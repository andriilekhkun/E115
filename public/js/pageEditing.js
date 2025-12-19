const pageBodyInView =  document.querySelector("#pageBody");
const pageContent = document.querySelector("#content").value;
pageBodyInView.innerHTML = pageContent;

const pageTitleInView = document.querySelector("#pageTitle");
const pageTitleInViewValue = pageTitleInView.textContent;

const additionalSettingsBox = document.querySelector("#additionalSettings");
const buttons = {
    header: document.querySelector("#header"),
    paragraph: document.querySelector("#paragraph"),
    breakline: document.querySelector("#breakline"),
    horizontalRule: document.querySelector("#horizontalRule"),
    orderedList: document.querySelector("#orderedList"),
    unorderedList: document.querySelector("#unorderedList")
};
const htmlTextAreaBox = document.querySelector("#content");

function appendSettings(id, labelTextContent, isList) {
    additionalSettingsBox.innerHTML = "";

    const label = document.createElement('label');
    label.htmlFor = id;
    label.textContent = labelTextContent;

    const input = document.createElement('input');
    input.type = "text";
    input.id = id;
    if(isList) input.placeholder = "pierwsze,drugie,trzecie..."

    const button = document.createElement('div');
    button.id = "acceptButton";
    button.textContent = "Dodaj";

    additionalSettingsBox.appendChild(label);
    additionalSettingsBox.appendChild(input);
    additionalSettingsBox.appendChild(button);

    return { label, input };
}

function acceptButtonListeting(label, input) {
    document.querySelector("#acceptButton").addEventListener("click", () => {
        let htmlText = "";
        let generalText = "";
        
        const htmlRegex = /<([a-zA-Z][a-zA-Z0-9-]*)\b[^>]*>[\s\S]*?<\/(\1|[a-zA-Z][a-zA-Z0-9-]*)>/;
        if(document.querySelector("#headerValue")){
            const text = document.querySelector("#headerValue").value;
            generalText = text;
            
            if(!htmlRegex.test(text))
                htmlText = `<h1>${text}</h1>`;
            else alert("Nie wolno dodawać do tekstu własnych znaczników!");
        } else if(document.querySelector("#paragraphValue")){
            const text = document.querySelector("#paragraphValue").value;
            generalText = text;

            if(!htmlRegex.test(text))
                htmlText = `<p>${text}</p>`;
            else alert("Nie wolno dodawać do tekstu własnych znaczników!");
        } else if(document.querySelector("#orderedValue")){
            const text = document.querySelector("#orderedValue").value;
            generalText = text;
            
            if(!htmlRegex.test(text)){
                htmlText = "<ol>\n";
                for(item of text.split(',')){
                    htmlText += `    <li>${item}</li>\n`;
                }
                htmlText += "</ol>";
            } else alert("Nie wolno dodawać do tekstu własnych znaczników!");
        } else if(document.querySelector("#unorderedValue")){
            const text = document.querySelector("#unorderedValue").value;
            generalText = text;
            
            if(!htmlRegex.test(text)){
                htmlText = "<ul>\n";
                for(item of text.split(',')){
                    htmlText += `    <li>${item}</li>\n`;
                }
                htmlText += "</ul>";
            } else alert("Nie wolno dodawać do tekstu własnych znaczników!");
        }

        if(!htmlRegex.test(generalText))
            htmlTextAreaBox.value += htmlText + "\n";
        else
            htmlTextAreaBox.placeholder = "Tutaj będzie automatycznie generowany podgląd HTML strony.\n\nMożesz go zmieniać na własne potrzeby."

        pageBodyInView.innerHTML += htmlText;

        additionalSettingsBox.removeChild(label);
        additionalSettingsBox.removeChild(input);
        additionalSettingsBox.removeChild(document.querySelector("#acceptButton"));

    });
}


document.querySelector("#title").addEventListener("input", () => {
    const titleInput = document.querySelector("#title");
    pageTitleInView.textContent = titleInput.value || pageTitleInViewValue;
});

buttons.header.addEventListener("click", () => {
    const settings = appendSettings("headerValue", "Tekst nagłówka:", false);
    acceptButtonListeting(settings.label, settings.input);
});

buttons.paragraph.addEventListener("click", () => {
    const seetings = appendSettings("paragraphValue", "Tekst paragrafu:", false);
    acceptButtonListeting(seetings.label, seetings.input);
});

buttons.orderedList.addEventListener("click", () => {
    const settings = appendSettings("orderedValue", "Elementy \"ol\" listy:", true);
    acceptButtonListeting(settings.label, settings.input);
});

buttons.unorderedList.addEventListener("click", () => {
    const settings = appendSettings("unorderedValue", "Elementy \"ul\" listy:", true);
    acceptButtonListeting(settings.label, settings.input);
});

buttons.breakline.addEventListener("click", () => {
    htmlTextAreaBox.value += "<br>\n";
    pageBodyInView.innerHTML += "<br>";
});

buttons.horizontalRule.addEventListener("click", () => {
    htmlTextAreaBox.value += "<hr>\n";
    pageBodyInView.innerHTML += "<hr>";
});

htmlTextAreaBox.addEventListener("input", () => {
    pageBodyInView.innerHTML = "<div></div>" + htmlTextAreaBox.value;
});

document.querySelector('#reset').addEventListener("click", () => {
    pageBodyInView.innerHTML = "<div></div>" + htmlTextAreaBox.textContent;
    pageTitleInView.textContent = pageTitleInViewValue;
});