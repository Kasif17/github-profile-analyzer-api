const githubService = require("../services/githubService");
const githubModel = require("../models/githubModel");
const cache = require("../utils/cache");

const analyzeProfile = async (req, res) => {
    try {

        const { username } = req.params;

        const cachedData = cache.get(username);

        if (cachedData) {
            return res.status(200).json({
                success: true,
                source: "cache",
                data: cachedData
            });
        }

        const githubData =
            await githubService.fetchGithubProfile(username);

        const profile = githubData.profile;
        const repos = githubData.repos;

        let languageCount = {};

        let totalStars = 0;
        let totalForks = 0;
        let totalWatchers = 0;

        let topRepository = "N/A";
        let maxStars = 0;

        repos.forEach((repo) => {

            totalStars += repo.stargazers_count || 0;

            totalForks += repo.forks_count || 0;

            totalWatchers += repo.watchers_count || 0;

            if (repo.stargazers_count > maxStars) {
                maxStars = repo.stargazers_count;
                topRepository = repo.name;
            }

            if (repo.language) {
                languageCount[repo.language] =
                    (languageCount[repo.language] || 0) + 1;
            }
        });

        let mostUsedLanguage = "N/A";
        let max = 0;

        for (let lang in languageCount) {

            if (languageCount[lang] > max) {

                max = languageCount[lang];
                mostUsedLanguage = lang;
            }
        }

        const averageStars =
            repos.length > 0
                ? (totalStars / repos.length).toFixed(2)
                : 0;

        const createdDate =
            new Date(profile.created_at);

        const accountAgeYears =
            (
                (Date.now() - createdDate.getTime()) /
                (1000 * 60 * 60 * 24 * 365)
            ).toFixed(2);

        const analyzedData = {
            username: profile.login,
            name: profile.name,
            bio: profile.bio,

            followers: profile.followers,
            following: profile.following,

            public_repos: profile.public_repos,
            public_gists: profile.public_gists,

            total_stars: totalStars,
            total_forks: totalForks,
            total_watchers: totalWatchers,

            average_stars: averageStars,

            top_repository: topRepository,

            account_age_years: accountAgeYears,

            most_used_language: mostUsedLanguage,

            profile_url: profile.html_url,
            avatar_url: profile.avatar_url
        };

        await githubModel.saveProfile(analyzedData);

        cache.set(username, analyzedData);

        res.status(200).json({
            success: true,
            source: "github",
            data: analyzedData
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getAllProfiles = async (
    req,
    res
) => {

    try {

        const page =
            parseInt(req.query.page) || 1;

        const limit =
            parseInt(req.query.limit) || 10;

        const profiles =
            await githubModel.getAllProfiles(
                page,
                limit
            );

        res.status(200).json({
            success: true,
            page,
            limit,
            count: profiles.length,
            data: profiles
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getSingleProfile = async (req, res) => {
    try {

        const profile =
            await githubModel.getProfileByUsername(
                req.params.username
            );

        if (!profile) {
            return res.status(404).json({
                success: false,
                message: "Profile not found"
            });
        }

        res.status(200).json({
            success: true,
            data: profile
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
const searchProfiles = async (
    req,
    res
) => {

    try {

        const keyword =
            req.query.username;

        const profiles =
            await githubModel.searchProfiles(
                keyword
            );

        res.status(200).json({
            success: true,
            count: profiles.length,
            data: profiles
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
module.exports = {
    analyzeProfile,
    getAllProfiles,
    getSingleProfile,
    searchProfiles
};