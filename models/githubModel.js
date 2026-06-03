const db = require("../config/db");

const saveProfile = (data) => {

    return new Promise((resolve, reject) => {

        const query = `
        INSERT INTO github_profiles
        (
            username,
            name,
            bio,
            followers,
            following,
            public_repos,
            public_gists,
            total_stars,
            total_forks,
            total_watchers,
            average_stars,
            top_repository,
            account_age_years,
            most_used_language,
            profile_url,
            avatar_url
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)

        ON DUPLICATE KEY UPDATE

            name = VALUES(name),
            bio = VALUES(bio),
            followers = VALUES(followers),
            following = VALUES(following),
            public_repos = VALUES(public_repos),
            public_gists = VALUES(public_gists),
            total_stars = VALUES(total_stars),
            total_forks = VALUES(total_forks),
            total_watchers = VALUES(total_watchers),
            average_stars = VALUES(average_stars),
            top_repository = VALUES(top_repository),
            account_age_years = VALUES(account_age_years),
            most_used_language = VALUES(most_used_language),
            profile_url = VALUES(profile_url),
            avatar_url = VALUES(avatar_url)
        `;

        db.query(
            query,
            [
                data.username,
                data.name,
                data.bio,
                data.followers,
                data.following,
                data.public_repos,
                data.public_gists,
                data.total_stars,
                data.total_forks,
                data.total_watchers,
                data.average_stars,
                data.top_repository,
                data.account_age_years,
                data.most_used_language,
                data.profile_url,
                data.avatar_url
            ],
            (err, result) => {

                if (err)
                    return reject(err);

                resolve(result);
            }
        );
    });
};

const getAllProfiles = (
    page = 1,
    limit = 10
) => {

    return new Promise((resolve, reject) => {

        const offset =
            (page - 1) * limit;

        db.query(
            `
            SELECT *
            FROM github_profiles
            ORDER BY analyzed_at DESC
            LIMIT ? OFFSET ?
            `,
            [
                Number(limit),
                Number(offset)
            ],
            (err, result) => {

                if (err)
                    return reject(err);

                resolve(result);
            }
        );
    });
};

const getProfileByUsername = (
    username
) => {

    return new Promise((resolve, reject) => {

        db.query(
            `
            SELECT *
            FROM github_profiles
            WHERE username = ?
            `,
            [username],
            (err, result) => {

                if (err)
                    return reject(err);

                resolve(result[0]);
            }
        );
    });
};

const searchProfiles = (
    keyword
) => {

    return new Promise((resolve, reject) => {

        db.query(
            `
            SELECT *
            FROM github_profiles
            WHERE username LIKE ?
            OR name LIKE ?
            `,
            [
                `%${keyword}%`,
                `%${keyword}%`
            ],
            (err, result) => {

                if (err)
                    return reject(err);

                resolve(result);
            }
        );
    });
};

module.exports = {
    saveProfile,
    getAllProfiles,
    getProfileByUsername,
    searchProfiles
};