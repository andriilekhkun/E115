const crypto = require('crypto');

const algoritm = "aes-256-cbc";
const key = crypto.randomBytes(32);
const iv = crypto.randomBytes(16);

const { addUser, addPage, getUsers, getUserBySlug, getUserPages, getUsersPagesAmount, getPageInfo, updatePage, updateUser, deletePage, deleteUser } = require('../models/cmsModel');

function slugify(text){
    return text
        .toString()
        .toLowerCase()
        .trim()
        .replace(/ą/g, 'a')
        .replace(/ć/g, 'c')
        .replace(/ę/g, 'e')
        .replace(/ł/g, 'l')
        .replace(/ń/g, 'n')
        .replace(/ó/g, 'o')
        .replace(/ś/g, 's')
        .replace(/[źż]/g, 'z')
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-');
}

async function makeUniqueSlug(text){
    const users = await getUsers();
    const usernameSlug = slugify(text);

    let uniqueSlug = usernameSlug;
    let suffix = 1;
    while(users.some(user => user.slug === uniqueSlug)){
        uniqueSlug = `${usernameSlug}-${++suffix}`;
    }

    return uniqueSlug;
}

function checkValidationOfUserData({ username, password }){
    const errors = [];
    if(!username || username.length < 3) errors.push("Zła nazwa użytkownika: min. 3 znaki");    
    if(!password || !/[a-zA-Z0-9]{8,}/.test(password) ) errors.push("Złe hasło: min. 8 znaków, w tym: małe, duże litery, cyfry");

    return errors;
}

function checkValidationOfUserDataForEditing({ username, newPassword, repeatNewPassword }){
    const errors = [];

    if(!username || username.length < 3) errors.push("Zła nazwa użytkownika: min. 3 znaki");
    if(!newPassword) errors.push("Wpisz nowe hasło.");
    if(!/[a-zA-Z0-9]{8,}/.test(newPassword)) errors.push("8 znaków, małych i dużych literek.");
    if(newPassword !== repeatNewPassword) errors.push("Hasło nie jest to same.");

    return errors;
}

async function createUser({ username, password }){
    const uniqueSlug = await makeUniqueSlug(username);

    const encrypter = crypto.createCipheriv(algoritm, key, iv);
    let encryptedPassword = encrypter.update(password, "utf8", "hex");
    encryptedPassword += encrypter.final("hex");

    return await addUser(username, uniqueSlug, encryptedPassword, { key: key.toString("hex"), iv: iv.toString("hex") });
}

async function createPage({ title, content }, userSlug){
    const userPages = await getAllUserPages(userSlug);
    
    const newPage = {
        slug: slugify(title),
        title,
        content,
        createdAt: Date.now().toString()
    };

    userPages.unshift(newPage);
    await addPage(userSlug, userPages);
}

async function getUserInfoBySlug(userSlug){
    return await getUserBySlug(userSlug);
}

async function getAllUsers() {
    return await getUsers();
}

async function getAllUserPages(userSlug){
    return await getUserPages(userSlug);
}

async function getPagesAmount(slug){
    return await getUsersPagesAmount(slug);
}

async function getPageInfoBySlugs(userSlug, pageSlug){
    return await getPageInfo(userSlug, pageSlug);
}

async function updatePageInfo(pageData, userSlug, pageSlug){
    const newPageSlug = slugify(pageData.title);
    return await updatePage(pageData, userSlug, pageSlug, newPageSlug);
}

async function updateUserInfo(userData, userSlug){
    let updatedUserSlug = slugify(userData.username);

    if(updatedUserSlug !== userSlug)
        updatedUserSlug = await makeUniqueSlug(userData.username);

    const encrypter = crypto.createCipheriv(algoritm, key, iv);
    let encryptedPassword = encrypter.update(userData.newPassword, "utf8", "hex");
    encryptedPassword += encrypter.final("hex");

    return await updateUser(userData, userSlug, updatedUserSlug, encryptedPassword, key.toString("hex"), iv.toString("hex"));
}

async function deletePageFromPages(userSlug, pageSlug){
    return await deletePage(userSlug, pageSlug);
}

async function deleteUserFromDatabase(userSlug){
    return await deleteUser(userSlug);
}

module.exports = { createUser, createPage, getUserInfoBySlug, getAllUsers, getAllUserPages, getPagesAmount, getPageInfoBySlugs, updatePageInfo, updateUserInfo, deletePageFromPages, deleteUserFromDatabase, checkValidationOfUserData, checkValidationOfUserDataForEditing, slugify, makeUniqueSlug };