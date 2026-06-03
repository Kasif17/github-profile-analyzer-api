const axios = require("axios");

const fetchGithubProfile = async (username) => {

    const headers = {
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`
    };

    const profile = await axios.get(
        `https://api.github.com/users/${username}`,
        { headers }
    );

    const repos = await axios.get(
        `https://api.github.com/users/${username}/repos?per_page=100`,
        { headers }
    );

    return {
        profile: profile.data,
        repos: repos.data
    };
};

module.exports = {
    fetchGithubProfile
};