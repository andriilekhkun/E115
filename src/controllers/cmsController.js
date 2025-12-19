const crypto = require('crypto');
const algoritm = "aes-256-cbc";

const cmsService = require('../services/cmsService');

function index(req, res){
    res.render("cms/index");
}

function addUser(req, res){
    res.render("cms/signup", {
        errors: null,
        values: {}
    });
}

async function manageAddingUser(req, res){
    const { username, password } = req.body;
    const errors = cmsService.checkValidationOfUserData({ username, password });

    if(errors.length > 0){
        return res.status(400).render('cms/signup', {
            errors,
            values: { ...req.body, password: '' }
        });
    } else {
        const user = await cmsService.createUser({ username, password });
        res.status(300).redirect(`/${user.slug}`);
    }
}

async function show(req, res){
    const user = await cmsService.getUserInfoBySlug(req.params.userSlug);
    
    if(!user){
        return res.status(404).render('cms/error', {
            title: "Błąd użytkownika",
            error: "Ups... Nie ma takiego użytkownika :(",
            linkToReturn: "/",
            linkToReturnText: "Wróć na stronę główną"
        });
    }
    
    let userPages = await cmsService.getAllUserPages(req.params.userSlug);
    
    if(req.query.sortBy){
        switch(req.query.sortBy){
            case "titleAsc":
                userPages = [...userPages].sort((a, b) => a.title.localeCompare(b.title, 'pl'));
                break;
            case "titleDesc":
                userPages = [...userPages].sort((a, b) => b.title.localeCompare(a.title, 'pl'));
                break;
            case "createdAtAsc":
                userPages = [...userPages].sort((a, b) => new Date(Number(a.createdAt)) - new Date(Number(b.createdAt)));
                break;
            case "createdAtDesc":
                userPages = [...userPages].sort((a, b) => new Date(Number(b.createdAt)) - new Date(Number(a.createdAt)));
                break;
            default:
                userPages = [...userPages];
                break;
        }
    }

    res.render('cms/show', {
        user: user,
        userPages: userPages
    });
}

function login(req, res){
    res.render('cms/login', {
        errors: null,
        values: {}
    });
}

async function manageLogging(req, res){
    const { username, password } = req.body;
    const users = await cmsService.getAllUsers();
    
    const errors = [];
    let foundUser = null;
    for(const user of users){
        const key = Buffer.from(user.hashing.key, 'hex');
        const iv = Buffer.from(user.hashing.iv, 'hex');
        
        const decrypter = crypto.createDecipheriv(algoritm, key, iv);
        let decryptedPassword = decrypter.update(user.password, "hex", "utf8");
        decryptedPassword += decrypter.final("utf8");
        
        if(username === user.username && password === decryptedPassword) {
            foundUser = user;
            break;
        }
    };

    if(!foundUser){
        errors.push("Nieprawidłowe dane.");
    }

    if(errors.length > 0){
        return res.status(400).render('cms/login', {
            errors,
            values: { ...req.body, password: '' }
        });
    } else {
        res.status(300).redirect(`${foundUser.slug}`);
    }
}

async function addNewPage(req, res){
    const user = await cmsService.getUserInfoBySlug(req.params.userSlug);
    if(!user){
        return res.status(300).redirect('/addUser');
    }
    
    const amountOfPages = await cmsService.getPagesAmount(user.slug);
    let viewPageTitle = 
        amountOfPages > 0 
            ? "Nowa strona " + (amountOfPages + 1).toString()
            : "Nowa strona";
    
    res.render('cms/page', {
        pageTitle: viewPageTitle,
        user,
        errors: null,
        values: {}
    });
}

async function manageAddingNewPage(req, res){
    const { title, content } = req.body;
    
    const previousPagesAmount = await cmsService.getPagesAmount(req.params.userSlug);
    if(title)
        await cmsService.createPage({ title, content }, req.params.userSlug);
    else {
        const user = await cmsService.getUserInfoBySlug(req.params.userSlug);

        if(!user)
            return res.status(300).redirect('/addUser');
        
        const amountOfPages = await cmsService.getPagesAmount(req.params.userSlug);
        let viewPageTitle = 
            amountOfPages > 0 
                ? "Nowa strona " + (amountOfPages + 1).toString()
                : "Nowa strona";

        return res.render('cms/page', {
            pageTitle: viewPageTitle,
            user,
            errors: null,
            values: {}
        });
    }
    const currentPagesAmount = await cmsService.getPagesAmount(req.params.userSlug);
    
    if(previousPagesAmount < currentPagesAmount)
        res.redirect(`/${req.params.userSlug}`);
    else 
        res.render('cms/error', {
            title: "Błąd dodania nowej strony",
            error: "Nie można dodać nową stronę",
            linkToReturn: "/",
            linkToReturnText: "Wróć na stronę główną"
        });
}

async function editPage(req, res){
    const pageInfo = await cmsService.getPageInfoBySlugs(req.params.userSlug, req.params.pageSlug);
    
    if (!pageInfo) {
        return res.status(404).render('cms/error', {
            title: "Nie znaleziono strony",
            error: "Ta strona nie istnieje",
            linkToReturn: `/${req.params.userSlug}`,
            linkToReturnText: "Wróć do panelu"
        });
    }

    res.render('cms/editPage', {
        user: pageInfo.user,
        page: pageInfo.page
    });
}

async function manageEditingPage(req, res){
    const { title, content } = req.body;

    const updateSucces = title ? await cmsService.updatePageInfo({ title, content }, req.params.userSlug, req.params.pageSlug) : false;
    
    if(!updateSucces){
        res.render('cms/error', {
            title: "Strona nie zaktualizowana",
            error: "Ta strona nie została zaktualizowana",
            linkToReturn: `/${req.params.userSlug}`,
            linkToReturnText: "Wróć do panelu"
        });
    } else res.redirect(`/${req.params.userSlug}`);
}

async function manageDeletingPage(req, res){
    const isDeleted = await cmsService.deletePageFromPages(req.params.userSlug, req.params.pageSlug);

    if(!isDeleted){
        return res.render('cms/error', {
            title: "Strona nie usunięta",
            error: "Ta strona nie została usunięta",
            linkToReturn: `/${req.params.userSlug}`,
            linkToReturnText: "Wróć do panelu"
        });
    } else res.redirect(`/${req.params.userSlug}`);
}

async function editUser(req, res){
    const user = await cmsService.getUserInfoBySlug(req.params.userSlug);

    if(!user){
        return res.render('cms/error', {
            title: "Użytkownik nie istnieje",
            error: "Ten użytkownik nie istnieje :/",
            linkToReturn: `/${req.params.userSlug}`,
            linkToReturnText: "Wróć do panelu"
        });
    }
    
    res.render('cms/editUser', {
        user,
        errors: null,
        values: {}
    });
}

async function manageEditingUser(req, res){
    const { username, newPassword, repeatNewPassword } = req.body;
    const errors = cmsService.checkValidationOfUserDataForEditing({ username, newPassword, repeatNewPassword });

    if(errors.length > 0){
        const slugifiedUsername = cmsService.slugify(username);
        const user = await cmsService.getUserInfoBySlug(slugifiedUsername);

        return res.render('cms/editUser', {
            user,
            errors,
            values: { ...req.body, newPassword: "", repeatNewPassword: "" }
        });
    } else {
        const updatedUser = await cmsService.updateUserInfo({ ...req.body }, req.params.userSlug);
        
        if(!updatedUser.isUpdated){
            return res.render('cms/error', {
                title: "Błąd edycji użytkownika",
                error: "Ups.. Jest błąd edycji",
                linkToReturn: `/${req.params.userSlug}`,
                linkToReturnText: "Wróć do panelu"
            });
        }
        else res.redirect(`/${updatedUser.newUserSlug}`);
    }
}

async function manageDeletingUser(req, res){
    const user = await cmsService.getUserInfoBySlug(req.params.userSlug);

    if(!user){
        return res.render('cms/error', {
            title: "Błąd usunięcia użytkownika",
            error: "Ups.. Jest błąd usunięcia: nie ma użytkownika",
            linkToReturn: "/",
            linkToReturnText: "Wróć do strony głównej"
        });
    } else {
        const isDeleted = await cmsService.deleteUserFromDatabase(req.params.userSlug);

        if(!isDeleted) {
            return res.render('cms/error', {
                title: "Błąd usunięcia użytkownika",
                error: "Ups.. Jest błąd usunięcia: błąd programu",
                linkToReturn: "/",
                linkToReturnText: "Wróć do strony głównej"
            });
        } else res.render('cms/index');
    }
}

module.exports = { index, addUser, manageAddingUser, show, login, manageLogging, addNewPage, manageAddingNewPage, editPage, manageEditingPage, manageDeletingPage, editUser, manageEditingUser, manageDeletingUser };