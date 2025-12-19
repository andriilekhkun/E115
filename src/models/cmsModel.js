const { getDB } = require('../data/connection');

async function addUser(username, slug, password, hashing){
    const db = getDB();
    await db.collection('users').insertOne({ username, slug, password, hashing, createdAt: new Date(), pages: [] });
    
    return await db.collection('users').findOne({ slug: slug });
}

async function addPage(userSlug, pages){
    const db = getDB();
    await db.collection('users').updateOne({ slug: userSlug }, { $set: { pages: pages } });
}

async function getUsers(){
    const db = getDB();
    return await db.collection('users').find().sort({ createdAt: -1 }).toArray();
}

async function getUserBySlug(slug){
    const db = getDB();
    return await db.collection('users').findOne({ slug: slug });
}

async function getUserPages(userSlug){
    const db = getDB();
    const user = await db.collection('users').findOne({ slug: userSlug });

    if(!user) return [];
    return user.pages || [];
}

async function getUsersPagesAmount(userSlug){
    const db = getDB();
    const user = await db.collection('users').findOne({ slug: userSlug });

    if(!user) return 0;
    return user.pages.length;
}

async function getPageInfo(userSlug, pageSlug){
    const db = getDB();

    const user = await db.collection('users').findOne(
        { slug: userSlug },
        { projection: { pages: 1, username: 1, slug: 1 } }
    );

    if (!user || !user.pages) return null;

    const page = user.pages.find(p => p.slug === pageSlug);

    if (!page) return null;

    return {
        user: {
            username: user.username,
            slug: user.slug
        },
        page
    };
}

async function updatePage(updatedData, userSlug, pageSlug, newPageSlug){
    const db = getDB();

    const user = await db.collection('users').findOne({ slug: userSlug });
    if (!user || !user.pages) return false;

    const pageIndex = user.pages.findIndex(p => p.slug === pageSlug);
    if (pageIndex === -1) return false;

    user.pages[pageIndex] = {
        ...user.pages[pageIndex],
        ...updatedData,
        slug: newPageSlug
    };

    await db.collection('users').updateOne(
        { slug: userSlug },
        { $set: { pages: user.pages } }
    );

    return true;
}

async function updateUser(updatedData, userSlug, newUserSlug, encryptedPassword, usedKey, usedIV){
    const db = getDB();
    const userUpdating = db.collection('users').updateOne(
        { slug: userSlug }, 
        { $set: {
                username: updatedData.username,
                slug: newUserSlug,
                password: encryptedPassword,
                hashing: {
                    key: usedKey,
                    iv: usedIV
                }
            }
        });
    
    const isUpdated = userUpdating ? true : false;
    return { isUpdated, newUserSlug };
}

async function deletePage(userSlug, pageSlug){
    const db = getDB();

    const user = await db.collection('users').findOne({ slug: userSlug });
    if (!user || !user.pages) return false;

    const filteredPages = user.pages.filter(p => p.slug !== pageSlug);

    if (filteredPages.length === user.pages.length) return false;

    await db.collection('users').updateOne(
        { slug: userSlug },
        { $set: { pages: filteredPages } }
    );

    return true;
}

async function deleteUser(userSlug){
    const db = getDB();
    const result = await db.collection('users').deleteOne({ slug: userSlug });

    return result.deletedCount === 1;
}

module.exports = { addUser, addPage, getUsers, getUserBySlug, getUserPages, getUsersPagesAmount, getPageInfo, updatePage, updateUser, deletePage, deleteUser };