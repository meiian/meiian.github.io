const theme = {
    availablesThemes: [
        {
            "id": "light-default",
            "name": "Light",
            "category": "light"
        },
        {
            "id": "dark-default",
            "name": "Dark",
            "category": "dark"
        },
        {
            "id": "dark-oled",
            "name": "Dark (OLED)",
            "category": "dark"
        },
        {
            "id": "dark-forest",
            "name": "Forest",
            "category": "dark"
        },
        {
            "id": "dark-autumn",
            "name": "Autumn",
            "category": "dark"
        },
        {
            "id": "dark-sunset",
            "name": "Sunset",
            "category": "dark"
        },
    ],

    apply(id) {
        document.getElementById("theme").href = `./styles/themes/${id}.css`;
    }
}

const globalSettings = {

    // attributes
    currentTheme: "dark-forest",
    showTitleOnTierList: false,

    // nodes
    activeThemeNode: null,

    // methods
    init() {
        this.readFromStorage();
        theme.apply(this.currentTheme);
    },

    renderPage() {
        const node = document.createElement("div");
        node.id = "settings-page-cont";

        const themeColumn = this.renderThemeColumn();
        node.append(themeColumn);

        const tierlistColumn = this.renderTierlistColumn();
        node.append(tierlistColumn);

        return node;
    },

    renderThemeColumn() {
        const themeColumn = document.createElement("div");
        themeColumn.classList.add("settings-column");
        const themeTitle = document.createElement("span");
        themeTitle.classList.add("settings-column-title");
        themeTitle.innerText = "Theme";
        themeColumn.append(themeTitle);
        const themeOptions = document.createElement("div");
        themeOptions.classList.add("settings-column-body");

        const lightSubtitle = document.createElement("span");
        lightSubtitle.classList.add("settings-column-subtitle");
        lightSubtitle.innerText = "Light";
        themeOptions.append(lightSubtitle);
        const lightThemes = theme.availablesThemes.filter(t => t.category === "light");
        this.renderThemeOptions(lightThemes, themeOptions);
        const darkSubtitle = document.createElement("span");
        darkSubtitle.classList.add("settings-column-subtitle");
        darkSubtitle.innerText = "Dark";
        themeOptions.append(darkSubtitle);
        const darkThemes = theme.availablesThemes.filter(t => t.category === "dark");
        this.renderThemeOptions(darkThemes, themeOptions);

        themeColumn.append(themeOptions);
        return themeColumn;
    },

    renderTierlistColumn() {
        const tierlistColumn = document.createElement("div");
        tierlistColumn.classList.add("settings-column");
        const tierlistTitle = document.createElement("span");
        tierlistTitle.classList.add("settings-column-title");
        tierlistTitle.innerText = "Tierlists";
        tierlistColumn.append(tierlistTitle);
        const tierlistOptions = document.createElement("div");
        tierlistOptions.classList.add("settings-column-body");

        const displaySubtitle = document.createElement("span");
        displaySubtitle.classList.add("settings-column-subtitle");
        displaySubtitle.innerText = "Display";
        tierlistOptions.append(displaySubtitle);

        const showTitleSection = document.createElement("div");
        showTitleSection.classList.add("settings-option-line");
        const showTitleSectionLabel = document.createElement("span");
        showTitleSectionLabel.innerText = "Show titles on covers?";
        showTitleSection.append(showTitleSectionLabel);
        showTitleSection.append(this.renderYesNoChoice('showTitleOnTierList'));
        tierlistOptions.append(showTitleSection);    

        tierlistColumn.append(tierlistOptions);
        return tierlistColumn;
    },
    
    renderThemeOptions(themes, themeOptions) {
        for (const t of themes) {
            const themeNode = document.createElement("div");
            themeNode.id = t.id;
            themeNode.innerHTML = t.name;
            themeNode.classList.add("settings-option-button");
            if(t.id === this.currentTheme) {
                themeNode.classList.add("active");
                this.activeThemeNode = themeNode;
            }
            themeNode.addEventListener("click", function(e) {
                globalSettings.activeThemeNode.classList.remove("active");
                globalSettings.currentTheme = e.target.id;
                theme.apply(e.target.id);
                e.target.classList.add("active");
                globalSettings.activeThemeNode = e.target;
                globalSettings.save();
            })
            themeOptions.append(themeNode);
        }
    },

    renderYesNoChoice(optionId) {
        const yesNoButton = document.createElement("div");
        if(globalSettings[optionId]) {
                yesNoButton.classList.add("active");
                yesNoButton.innerText = "Yes";
            } else {
                yesNoButton.classList.remove("active");
                yesNoButton.innerText = "No";
        }
        yesNoButton.classList.add("settings-option-button", "text-center");
        yesNoButton.addEventListener("click", function(e) {
            globalSettings[optionId] = !globalSettings[optionId];
            if(globalSettings[optionId]) {
                yesNoButton.classList.add("active");
                yesNoButton.innerText = "Yes";
            } else {
                yesNoButton.classList.remove("active");
                yesNoButton.innerText = "No";
            }
            globalSettings.save();
        })
        return yesNoButton;
    },

    readFromStorage() {
        const storedSettings = storage.readSettings();
        if(storedSettings) {
            this.currentTheme = storedSettings.currentTheme;
            this.showTitleOnTierList = (storedSettings.showTitleOnTierList) ? storedSettings.showTitleOnTierList : false;
        } else {
            this.save();
        }
    },

    save() {
        const toStoreSettings = {
            "currentTheme": this.currentTheme,
            "showTitleOnTierList": this.showTitleOnTierList
        };
        storage.writeSettings(toStoreSettings);
    }
}