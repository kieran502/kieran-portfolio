const modelViewerContainer = document.querySelector("#model-viewer-container");
const modelViewer = document.querySelector("#viewer");
const module = document.querySelector("#module");

let cameraTarget = "219m 5.41m -175m";
let cameraOrbit = "163.9deg 75deg 75m";
let fieldOfView = '30deg';
let imgPathArray;
let slideshowTimer;
let imgContainer = document.querySelector("#images");
let curentImgNum = 1;
let hotspotTimer;
let lastHotspot;
let nextImgNum = 2;
let activeMenuItem = "large-organisation-menu";
let width;
let height;
var step = 0;
var publicPos = "centre";
var largeOrgPos = "centre";

const mobileBreakPoint = {
    largeOrganisation: 1132,
    publicSector: 1590,
};

const cameraPos = {
    largeOrganisation: {
        desktop: {
            orbit: "163.9deg 75deg 75m",
            target: "219m 5.41m -175m"
        },
        mobile: {
            centre: {
                orbit: "163.9deg 75deg 75m",
                target: "219m 5.41m -175m"
            },
            right: {
                orbit: "195deg 75deg 75m",
                target: "200m 5.41m -175m"
            },
            left: {
                orbit: "50deg 82deg 85m",
                target: "219m 5.41m -175m"
            },
        },
    },
    publicSector: {
        desktop: {
            orbit: "0deg 70deg 120m",
            target: "155m 5m -10m",
        },
        mobile: {
            centre: {
                orbit: "0deg 70deg 120m",
                target: "155m 5m -10m",
            },
            right: {
                orbit: "46deg 75deg 120m",
                target: "175m 0m -50m",
            },
            left: {
                orbit: "300deg 75deg 120m",
                target: "130m 0m -40m",
            },
        },
    }
};

window.addEventListener('load', function () {
    const resize_ob = new ResizeObserver(function (entries) {
        console.log(entries);
        // since we are observing only a single element, so we access the first element in entries array
        let rect = entries[0].contentRect;

        // current width & height
        width = rect.width;
        height = rect.height;

        showHideMore();
        setCameraRestValues()
        resetCamera();

    });

    // start observing for resize
    resize_ob.observe(document.querySelector("body"));
})


const module_info = {
    1: {
        header: `<h2>Combined Heat and Power &lpar;CHP&rpar;</h2>`,
        subheading: `<h3>Large Organisation</h3>`,
        body: `<p>Combined Heat and Power (CHP), also known as cogeneration, uses a single or blended fuel to generate heat and electricity simultaneously. This can be part or fully powered by hydrogen. Some CHP units also generate chilled water, known as trigeneration.</p><br>
            <p>Depending on your system, you could see cost savings of up to 40% with CHP, helping you to improve your bottom line as well as your organisation’s resilience. And, with our 100% hydrogen-ready options, you could start your transition to a low carbon future.</p>`,
        imgArray: [
            './assets/img/Coca-Cola.png',
        ],
        link: `https://www.centricabusinesssolutions.com/energy-solutions/chp-units-combined-heat-and-power`,
        supportingServices: `1`
    },
    2: {
        header: `<h2>Commercial Solar Panels</h2>`,
        subheading: `<h3>Large Organisation</h3>`,
        body: `<p>Commercial solar panels convert sunlight into DC electricity, which is then converted into AC electricity for use onsite. This means you can reduce the quantity of electricity you need to import from the grid, reducing your costs and improving your resilience.</p><br>
        <p>With our Solar Power Purchase Agreement (PPA), you could invest in solar technology with no upfront capital needed. And, with an expected asset lifetime of up to 20 years, you'll be able to secure long-term savings for your organisation.</p>`,
        imgArray: [
            './assets/img/GettyImages-1354581999.png',
            './assets/img/GettyImages-613168472.png',
            './assets/img/Affinity Water 1.png',
        ],
        link: `https://www.centricabusinesssolutions.com/energy-solutions/commercial-solar-panels`,
        supportingServices: `1`
    },
    3: {
        header: `<h2>Heat Pumps</h2>`,
        subheading: `<h3>Large Organisation</h3>`,
        body: `<p>Heat Pumps extract heat from a ground, air, water or wastewater source. Through an electrically driven compressor, this is converted into usable heat and hot water for your organisation.
</p><br>
        <p>With a Ground or Air-Source Heat Pump, you could secure potential cost savings of up to 60% - helping you to transform your budget for the long term. On top of this, our Heat Pumps are compatible with remote monitoring, helping you to track the overall performance of your energy estate - and identify opportunities to cut waste.</p>`,
        imgArray: [
            './assets/img/GettyImages-1455640510.png',
        ],
        link: `https://www.centricabusinesssolutions.com/energy-solutions/commercial-heat-pumps`,
        supportingServices: `1`
    },
    4: {
        header: `<h2>Operations and Maintenance</h2>`,
        subheading: `<h3>Large Organisation</h3>`,
        body: `<p>Operations and Maintenance (O&M) provides regular, proactive maintenance to keep your energy assets performing at their best. With regular onsite Combined Heat and Power (CHP) inspections and solar panel cleaning, you'll be able to rest assured that you're getting the most out of your energy solutions.</p><br>
        <p>Our expert O&M team have over 35 years of experience caring for a range of energy assets - so you'll know that your solutions are in safe hands. And, with PowerRadar integration, you'll be able to visualise your assets' performance over time and quickly respond to any maintenance issues, giving you additional peace of mind.</p>`,
        imgArray: [
            './assets/img/Chris Watt Photography_10.png',
        ],
        link: `https://www.centricabusinesssolutions.com/energy-solutions/operations-maintenance`,
        supportingServices: ``
    },
    5: {
        header: `<h2>Microgrids</h2>`,
        subheading: `<h3>Large Organisation</h3>`,
        body: `<p>At Centrica Business Solutions, we offer a broad portfolio of energy solutions, many of which can be integrated into a Microgrid to power your organisation - including Solar PV, Heat Pumps, Combined Heat and Power (CHP), Battery Storage, and more.</p><br>
        <p>A Microgrid is a self-sufficient and self-contained system of interconnected energy generation and storage technologies, which operates completely separately from the main power grid. This means you can reduce energy costs, lower your carbon emissions, and get complete resilience in the event of grid outages.</p>`,
        imgArray: [
            './assets/img/microgrid.png',
        ],
        link: `https://www.centricabusinesssolutions.com/energy-solutions/microgrids`,
        supportingServices: `1`
    },
    6: {
        header: `<h2>Combined Heat and Power &lpar;CHP&rpar;</h2>`,
        subheading: `<h3>Public Sector</h3>`,
        body: `<p>Combined Heat and Power (CHP), also known as cogeneration, uses a single or blended fuel to generate heat and electricity simultaneously. This can be part or fully powered by hydrogen. Some CHP units also generate chilled water, known as trigeneration.</p><br>
        <p>Depending on your system, you could see cost savings of up to 40% with CHP, helping you to improve your bottom line as well as your organisation’s resilience. And, with our 100% hydrogen-ready options, you could start your transition to a low carbon future.</p>`,
        imgArray: [
            './assets/img/Coca-Cola.png',
        ],
        link: `https://www.centricabusinesssolutions.com/energy-solutions/chp-units-combined-heat-and-power`,
        supportingServices: `1`
    },
    7: {
        header: `<h2>Commercial Solar Panels</h2>`,
        subheading: `<h3>Public Sector</h3>`,
        body: `<p>Reduce your energy costs and carbon emissions with a full turnkey Commercial Solar solution. We deliver ground or roof mounted installations, alongside Solar Carports, to suit a range of different requirements.</p><br>
        <p>With our Solar Power Purchase Agreement (PPA), you could invest in Solar technology with no upfront capital needed. And, with an expected asset lifetime of up to 20 years, you'll be able to secure long-term savings for your organisation.</p>`,
        imgArray: [
            './assets/img/GettyImages-1354581999.png',
            './assets/img/GettyImages-613168472.png'
        ],
        link: `https://www.centricabusinesssolutions.com/energy-solutions/commercial-solar-panels`,
        supportingServices: `1`
    },
    8: {
        header: `<h2>Heat Pumps</h2>`,
        subheading: `<h3>Public Sector</h3>`,
        body: `<p>Heat Pumps extract heat from a ground, air, water or wastewater source. Through an electrically driven compressor, this is converted into usable heat and hot water for your organisation.</p><br>
        <p>With a Ground or Air-Source Heat Pump, you could secure potential cost savings of up to 60% - helping you to transform your budget for the long term. On top of this, our Heat Pumps are compatible with remote monitoring, helping you to track the overall performance of your energy estate - and identify opportunities to cut waste.</p>`,
        imgArray: [
            './assets/img/GettyImages-1455640510.png',
        ],
        link: `https://www.centricabusinesssolutions.com/energy-solutions/commercial-heat-pumps`,
        supportingServices: `1`
    },
    9: {
        header: `<h2>Operations and Maintenance</h2>`,
        subheading: `<h3>Public Sector</h3>`,
        body: `<p>Operations and Maintenance (O&M) provides regular, proactive maintenance to keep your energy assets performing at their best. With regular onsite Combined Heat and Power (CHP) inspections and solar panel cleaning, you'll be able to rest assured that you're getting the most out of your energy solutions.</p><br>
        <p>Our expert O&M team have over 35 years of experience caring for a range of energy assets - so you'll know that your solutions are in safe hands. And, with PowerRadar integration, you'll be able to visualise your assets' performance over time and quickly respond to any maintenance issues, giving you additional peace of mind.</p>`,
        imgArray: [
            './assets/img/Chris Watt Photography_10.png',
        ],
        link: `https://www.centricabusinesssolutions.com/energy-solutions/operations-maintenance`,
        supportingServices: ``
    },
    10: {
        header: `<h2>Battery Storage</h2>`,
        subheading: `<h3>Public Sector</h3>`,
        body: `<p>As part of a multi-tech solution, battery storage can help you to make the most of your onsite energy generation. By storing the electricity you generate from Combined Heat and Power (CHP), solar or heat pumps, you can improve your organisation's resilience and shield your budget from volatile energy prices.</p><br>
        <p>Our team can support you in integrating battery storage into your energy estate, and 'offloading' your energy to the grid when it's financially beneficial for you to do so.</p>`,
        imgArray: [
            './assets/img/MicrosoftTeams-image_25.png',
            './assets/img/MicrosoftTeams-image_26.png',
        ],
        link: ``,
        supportingServices: `1`
    },
    11: {
        header: `<h2>Electric Vehicle (EV) Chargers</h2>`,
        subheading: `<h3>Public Sector</h3>`,
        body: `<p>As part of a multi-tech solution, electric vehicle (EV) charging can help you to kickstart your transition to net zero. By providing opportunities for visitors and colleagues to charge electric vehicles, as well as electrifying your own fleet, you could start to reduce your carbon footprint.</p><br>
        <p>Our team can help you to integrate EV charging into your existing site or sites, helping you to transform your estate for a low carbon future.</p>`,
        imgArray: [
            './assets/img/GettyImages-1406889622.png',
        ],
        link: ``,
        supportingServices: `1`
    },
    12: {
        header: `<h2>Heat Networks</h2>`,
        subheading: `<h3>Public Sector</h3>`,
        body: `<p>Heat networks distribute heat and cooling across your site. This is generated by Heat Pumps, hydrogen-ready Combined Heat and Power (CHP) or a boiler system located in a centralised plant room or energy centre. It’s then distributed across your site through a network of heavily insulated pipes.</p><br>
        <p>This approach minimises energy infrastructure expenditure, including fuel supplies, plant housing, network connections, exhaust management and security. Heat networks can also scale easily, to incorporate new heat sources or new site requirements.</p>`,
        imgArray: [
            './assets/img/MicrosoftTeams-image_5.png',
            './assets/img/MicrosoftTeams-image_6.png',
        ],
        link: ``,
        supportingServices: `1`
    },
    13: {
        header: `<h2>Energy Efficiency</h2>`,
        subheading: `<h3>Public Sector</h3>`,
        body: `<p>As part of a multi-tech solution, energy efficiency measures can help your business to adapt to the changing needs of your energy strategy. Whether you're looking for building insulation, double glazing, cost-effective LED lighting or other fabric upgrades, our team can help you to shape your building in line with your transition to a low carbon future.</p>`,
        imgArray: [
            './assets/img/EnergyEfficiency1.png',
            './assets/img/GettyImages-1479072131.png',
            './assets/img/EnergyEfficiency2.png',
        ],
        link: ``,
        supportingServices: `1`
    },
    15: {
        header: `<h2>Ground Mount Solar PV</h2>`,
        subheading: `<h3>Landowner</h3>`,
        body: `<p>With large-scale commercial solar panels, you could transform your land into an asset to support the UK & Ireland's transition to net zero. We'll partner with you to lease your land for solar development, earning you a secure income as well as maximising your available space.</p><br>
        <p>We've already installed more than 85MW of grid-connected solar plants in the UK, as part of our plans to deliver around 1GW of flexible energy assets. And, with 200 years of experience as energy sector leaders, we have the expertise to support you in transforming your land.</p>`,
        imgArray: [
            './assets/img/GettyImages-1316576347 (1).png',
        ],
        link: `https://www.centricabusinesssolutions.com/energy-solutions/centrica-energy-assets`,
        supportingServices: ``
    },
    16: {
        header: `<h2>Battery Storage Assets</h2>`,
        subheading: `<h3>Landowner</h3>`,
        body: `<p>By leasing your land for battery storage, you could help to support the UK & Ireland's transition to a low carbon future. We'll work with you to install battery storage on your land, making the most of your space as well as earning you a seure source of income over the 30-40 year asset lifetime.</p><br>
        <p>We've already installed more than 50MW of battery storage in the UK, as part of our plans to deliver around 1GW of flexible energy assets. And, with 200 years of experience as energy sector leaders, we have the expertise to support you in transforming your land.</p>`,
        imgArray: [
            './assets/img/DJI_0911-02 (2).png',
            './assets/img/GettyImages-1217571666 (1).png',
        ],
        link: `https://www.centricabusinesssolutions.com/energy-solutions/centrica-energy-assets`,
        supportingServices: ``

    },
    17: {
        header: `<h2>Operations and Maintenance</h2>`,
        subheading: `<h3>Landowner</h3>`,
        body: `<p>Over the 30-40 year lifetime of your solar or battery asset, we'll work with you to take care of it - and your land.</p><br>
        <p>For example, we'll carry out regular solar panel cleaning to ensure that your asset is performing at its best. We'll take care of your property throughout the duration of the partnership, and return your land to its original state when your assets are decommissioned.</p><br>
        <p>We'll also monitor your assets around the clock with our market-leading optimisation software - helping to highlight any potential issues and give you peace of mind that your assets are performing optimally.</p>`,
        imgArray: [
            './assets/img/GettyImages-590590711.png',
        ],
        link: ``,
        supportingServices: ``

    },
    18: {
        header: `<h2>Trigeneration</h2>`,
        subheading: `<h3>Large Organisation</h3>`,
        body: `<p>Trigeneration is a type of Combined Heat and Power (CHP) system, which generates chilled water in addition to heat and power.</p><br>
            <p>Depending on your system, you could achieve an efficiency level of up to 80% by utilising the heat, power and chilled water you generate onsite. And, by powering your trigeneration unit with hydrogen, you can accelerate your journey to a low carbon future.</p>`,
        imgArray: [
            './assets/img/CBS_Magna.png',
        ],
        link: `https://www.centricabusinesssolutions.com/energy-solutions/chp-units-combined-heat-and-power`,
        supportingServices: `1`
    },
    19: {
        header: `<h2>Trigeneration</h2>`,
        subheading: `<h3>Public Sector</h3>`,
        body: `<p>Trigeneration is a type of Combined Heat and Power (CHP) system, which generates chilled water in addition to heat and power.</p><br>
            <p>Depending on your system, you could achieve an efficiency level of up to 80% by utilising the heat, power and chilled water you generate onsite. And, by powering your trigeneration unit with hydrogen, you can accelerate your journey to a low carbon future.</p>`,
        imgArray: [
            './assets/img/CBS_Magna.png',
        ],
        link: `https://www.centricabusinesssolutions.com/energy-solutions/chp-units-combined-heat-and-power`,
        supportingServices: `1`
    },
}

const annotationClicked = (annotation) => {
    const dataset = annotation.dataset;
    if (!dataset.target || !dataset.orbit) return;
    modelViewer.cameraTarget = dataset.target;
    modelViewer.cameraOrbit = dataset.orbit;
    modelViewer.fieldOfView = dataset.field;
}

modelViewerContainer.querySelectorAll('button').forEach((button) => {
    button.addEventListener('click', () => annotationClicked(button));
});

modelViewer.addEventListener('model-visibility', (event) => {
    if (event.detail.visible == true) {

        displayHotSpots();

        modelViewerContainer.querySelectorAll('.menu-item').forEach((menuItem) => {
            menuItem.style.visibility = 'visible';
        });
    }
});

function loadModule(hotspot) {
    closeModule();
    clearTimeout(hotspotTimer);
    lastHotspot = document.activeElement;
    document.querySelector("#module-header").innerHTML = module_info[hotspot]['header'];
    document.querySelector("#module-body").innerHTML = module_info[hotspot]['body'];

    if (module_info[hotspot]['link'] == "") {
        document.querySelector("#module-cta").style.display = "none";
    } else {
        document.querySelector("#module-cta").style.display = "block";
        document.querySelector("#module-cta").href = module_info[hotspot]['link'];
    }

    if (module_info[hotspot]['supportingServices'] == "") {
        document.querySelector("#support-services").style.display = "none";
        document.querySelectorAll('.hide-on-microgrid').forEach((link) => {
            link.style.display = "none";
        });
    } else {
        document.querySelector("#support-services").style.display = "block";
        document.querySelectorAll('.hide-on-microgrid').forEach((link) => {
            link.style.display = "block";
        });
        if (hotspot === 5) {
            document.querySelectorAll('.hide-on-microgrid').forEach((link) => {
                link.style.display = "none";
            });
        }
    }

    modelViewer.querySelectorAll('.hotspot').forEach((button) => {
        button.style.visibility = "hidden";
    });

    module.style.display = "grid";
    document.querySelector("#close").focus({preventScroll:true});

    imgPathArray = module_info[hotspot]['imgArray'];

    if (imgPathArray.length === 1) {
        imgContainer.style.display = "block";

        createImg(imgPathArray[0]);

    } else if (imgPathArray.length > 1) {
        imgContainer.style.display = "flex";

        let i = 0;

        while (i < imgPathArray.length) {
            createImg(imgPathArray[i], i + 1);

            i++;
        }

        slideshowTimer = setTimeout(slideshow, 2500);
    }

}

function createImg(imgPath, imgID = 1) {
    const image = document.createElement("div");
    image.id = 'img-' + imgID;
    image.style.backgroundImage = `url("${imgPath}")`;
    image.classList.add("absolute");
    image.classList.add("bg-cover");
    image.style.transition = "left 1s";
    image.style.height = "30rem";
    image.style.width = "34rem";
    image.style.marginLeft = "26rem";

    if (imgID > 1) {
        image.classList.add("-z-30");
        image.style.left = "34rem";
    } else {
        image.classList.add("-z-20");
    }

    image.style.opacity = imgID === 1 ? "1" : "0";
    imgContainer.prepend(image);
}

function slideshow() {
    const currentImage = document.getElementById(`img-${curentImgNum}`);
    const nextImage = document.getElementById(`img-${nextImgNum}`);
    if (!currentImage || !nextImage || module.style.display === "none") return;
    currentImage.style.opacity = "0";
    nextImage.style.opacity = "1";
    curentImgNum = nextImgNum;
    nextImgNum = nextImgNum % imgPathArray.length + 1;
    slideshowTimer = setTimeout(slideshow, 3500);
}

function closeAndReset() {
    closeModule();
    resetCamera()
    lastHotspot?.focus({preventScroll:true});
}

function resetCamera() {
    modelViewer.cameraTarget = cameraTarget;
    modelViewer.cameraOrbit = cameraOrbit;
    modelViewer.fieldOfView = fieldOfView;
}

function closeModule() {
    clearTimeout(slideshowTimer);
    clearTimeout(hotspotTimer);
    module.style.display = "none";
    imgContainer.replaceChildren();
    imgContainer.style.display = "none";
    curentImgNum = 1;
    nextImgNum = 2;
    hotspotTimer = setTimeout(displayHotSpots, 300);
}

function setCameraRestValues() {
    switch (activeMenuItem) {
        case "large-organisation-menu":
            if (width >= mobileBreakPoint['largeOrganisation']) {
                cameraOrbit = cameraPos['largeOrganisation']['desktop']['orbit'];
                cameraTarget = cameraPos['largeOrganisation']['desktop']['target'];
            } else {
                switch (largeOrgPos) {
                    case "centre":
                        cameraOrbit = cameraPos['largeOrganisation']['mobile']['centre']['orbit'];
                        cameraTarget = cameraPos['largeOrganisation']['mobile']['centre']['target'];
                        break;
                    case "right":
                        cameraOrbit = cameraPos['largeOrganisation']['mobile']['right']['orbit'];
                        cameraTarget = cameraPos['largeOrganisation']['mobile']['right']['target'];
                        break;
                    case "left":
                        cameraOrbit = cameraPos['largeOrganisation']['mobile']['left']['orbit'];
                        cameraTarget = cameraPos['largeOrganisation']['mobile']['left']['target'];
                        break;
                }

            }

            break;
        case "public-sector-menu":
            if (width >= mobileBreakPoint['publicSector']) {
                cameraOrbit = cameraPos['publicSector']['desktop']['orbit'];
                cameraTarget = cameraPos['publicSector']['desktop']['target'];
            } else {
                switch (publicPos) {
                    case "centre":
                        cameraOrbit = cameraPos['publicSector']['mobile']['centre']['orbit'];
                        cameraTarget = cameraPos['publicSector']['mobile']['centre']['target'];
                        break;
                    case "right":
                        cameraOrbit = cameraPos['publicSector']['mobile']['right']['orbit'];
                        cameraTarget = cameraPos['publicSector']['mobile']['right']['target'];
                        break;
                    case "left":
                        cameraOrbit = cameraPos['publicSector']['mobile']['left']['orbit'];
                        cameraTarget = cameraPos['publicSector']['mobile']['left']['target'];
                        break;
                }

            }
            break;
    }

}

function showHideMore() {
    switch (activeMenuItem) {
        case "public-sector-menu":
            if (width >= mobileBreakPoint['publicSector']) {
                document.querySelector(`#public-sector-right`).style.display = "none";
                document.querySelector(`#public-sector-left`).style.display = "none";
                resetCamera();
            } else if (width < mobileBreakPoint['publicSector']) {
                switch (publicPos) {
                    case "centre":
                        document.querySelector(`#public-sector-right`).style.display = "block";
                        document.querySelector(`#public-sector-left`).style.display = "block";
                        break;
                    case "left":
                        document.querySelector(`#public-sector-right`).style.display = "block";
                        break;
                    case "right":
                        document.querySelector(`#public-sector-left`).style.display = "block";
                        break;
                }
            }
            break;
        case "large-organisation-menu":
            if (width >= mobileBreakPoint['largeOrganisation']) {
                document.querySelector(`#large-org-right`).style.display = "none";
                document.querySelector(`#large-org-left`).style.display = "none";
                resetCamera();
            } else if (width < mobileBreakPoint['largeOrganisation']) {
                switch (largeOrgPos) {
                    case "centre":
                        document.querySelector(`#large-org-right`).style.display = "block";
                        document.querySelector(`#large-org-left`).style.display = "block";
                        break;
                    case "left":
                        document.querySelector(`#large-org-right`).style.display = "block";
                        break;
                    case "right":
                        document.querySelector(`#large-org-right`).style.display = "none";
                        document.querySelector(`#large-org-left`).style.display = "block";
                        break;
                }
            }
            break;
    }
}

function modelMenuSelect(menuItemId) {
    closeModule();
    if (activeMenuItem != menuItemId) {
        document.querySelector(`#${menuItemId}`).classList.remove('bg-gray-300');
        document.querySelector(`#${menuItemId}`).classList.add('bg-white');
        document.querySelector(`#${activeMenuItem}`).classList.remove('bg-white');
        document.querySelector(`#${activeMenuItem}`).classList.add('bg-gray-300');
        activeMenuItem = menuItemId;

        document.querySelector(`#public-sector-right`).style.display = "none";
        document.querySelector(`#public-sector-left`).style.display = "none";
        document.querySelector(`#large-org-right`).style.display = "none";
        document.querySelector(`#large-org-left`).style.display = "none";
        document.querySelector(`#land-right`).style.display = "none";
        document.querySelector(`#land-left`).style.display = "none";

        if (menuItemId == "public-sector-menu") {
            modelViewer.querySelectorAll('.public-hotspot').forEach((button) => {
                button.style.visibility = "visible";
            });
            modelViewer.querySelectorAll('.large-hotspot').forEach((button) => {
                button.style.visibility = 'hidden';
            });
            modelViewer.querySelectorAll('.land-hotspot').forEach((button) => {
                button.style.visibility = 'hidden';
            });

            if (width < mobileBreakPoint['publicSector']) {
                document.querySelector(`#public-sector-right`).style.display = "block";
                document.querySelector(`#public-sector-left`).style.display = "block";
                document.querySelector(`#large-org-right`).style.display = "none";
                document.querySelector(`#large-org-left`).style.display = "none";
            }
        }

        if (menuItemId == "large-organisation-menu") {
            modelViewer.querySelectorAll('.public-hotspot').forEach((button) => {
                button.style.visibility = 'hidden';
            });
            modelViewer.querySelectorAll('.large-hotspot').forEach((button) => {
                button.style.visibility = "visible";
            });

            if (width < mobileBreakPoint['largeOrganisation']) {
                document.querySelector(`#large-org-right`).style.display = "block";
                document.querySelector(`#large-org-left`).style.display = "none";
                document.querySelector(`#public-sector-right`).style.display = "none";
                document.querySelector(`#public-sector-left`).style.display = "none";
                document.querySelector(`#land-right`).style.display = "none";
                document.querySelector(`#land-left`).style.display = "none";
            }
        }

        publicPos = "centre";
        largeOrgPos = "centre";
    }

    setCameraRestValues();
}

function publicRight() {
    if (publicPos == "centre") {
        setTimeout(function () {
            document.querySelector(`#public-sector-right`).style.display = "none";
            document.querySelector(`#public-sector-left`).dataset.orbit = cameraPos['publicSector']['mobile']['centre']['orbit'];
            document.querySelector(`#public-sector-left`).dataset.target = cameraPos['publicSector']['mobile']['centre']['target'];
        }, 10);

        cameraOrbit = cameraPos['publicSector']['mobile']['right']['orbit'];
        cameraTarget = cameraPos['publicSector']['mobile']['right']['target'];

        publicPos = "right";
    } else {
        setTimeout(function () {
            document.querySelector(`#public-sector-left`).style.display = "block";
            document.querySelector(`#public-sector-right`).dataset.orbit = cameraPos['publicSector']['mobile']['right']['orbit'];
            document.querySelector(`#public-sector-right`).dataset.target = cameraPos['publicSector']['mobile']['right']['target'];
        }, 10);

        cameraOrbit = cameraPos['publicSector']['mobile']['centre']['orbit'];
        cameraTarget = cameraPos['publicSector']['mobile']['centre']['target'];

        publicPos = "centre";

    }
}

function publicLeft() {
    if (publicPos == "centre") {
        setTimeout(function () {
            document.querySelector(`#public-sector-left`).style.display = "none";
            document.querySelector(`#public-sector-right`).dataset.orbit = cameraPos['publicSector']['mobile']['centre']['orbit'];
            document.querySelector(`#public-sector-right`).dataset.target = cameraPos['publicSector']['mobile']['centre']['target'];
        }, 10);

        cameraOrbit = cameraPos['publicSector']['mobile']['left']['orbit'];
        cameraTarget = cameraPos['publicSector']['mobile']['left']['target'];

        publicPos = "left";
    } else {
        setTimeout(function () {
            document.querySelector(`#public-sector-right`).style.display = "block";
            document.querySelector(`#public-sector-left`).dataset.orbit = cameraPos['publicSector']['mobile']['left']['orbit'];
            document.querySelector(`#public-sector-left`).dataset.target = cameraPos['publicSector']['mobile']['left']['target'];
        }, 10);

        cameraOrbit = cameraPos['publicSector']['mobile']['centre']['orbit'];
        cameraTarget = cameraPos['publicSector']['mobile']['centre']['target'];

        publicPos = "centre";
    }
}

function publicCentre() {
    document.querySelector(`#public-sector-left`).setAttribute("onclick", "publicLeft()");
}

function largOrgRight() {

    if (largeOrgPos == "centre") {
        setTimeout(function () {
            document.querySelector(`#large-org-right`).style.display = "none";
            document.querySelector(`#large-org-left`).dataset.orbit = cameraPos['largeOrganisation']['mobile']['centre']['orbit'];
            document.querySelector(`#large-org-left`).dataset.target = cameraPos['largeOrganisation']['mobile']['centre']['target'];
        }, 10);

        cameraOrbit = cameraPos['largeOrganisation']['mobile']['right']['orbit'];
        cameraTarget = cameraPos['largeOrganisation']['mobile']['right']['target'];

        largeOrgPos = "right";
    } else {
        setTimeout(function () {
            document.querySelector(`#large-org-left`).style.display = "block";
            document.querySelector(`#large-org-right`).dataset.orbit = cameraPos['largeOrganisation']['mobile']['right']['orbit'];
            document.querySelector(`#large-org-right`).dataset.target = cameraPos['largeOrganisation']['mobile']['right']['target'];
        }, 10);

        cameraOrbit = cameraPos['largeOrganisation']['mobile']['centre']['orbit'];
        cameraTarget = cameraPos['largeOrganisation']['mobile']['centre']['target'];

        largeOrgPos = "centre";

    }


}

function largeOrgLeft() {
    if (largeOrgPos == "centre") {
        setTimeout(function () {
            document.querySelector(`#large-org-left`).style.display = "none";
            document.querySelector(`#large-org-right`).dataset.orbit = cameraPos['largeOrganisation']['mobile']['centre']['orbit'];
            document.querySelector(`#large-org-right`).dataset.target = cameraPos['largeOrganisation']['mobile']['centre']['target'];
        }, 10);

        cameraOrbit = cameraPos['largeOrganisation']['mobile']['left']['orbit'];
        cameraTarget = cameraPos['largeOrganisation']['mobile']['left']['target'];

        largeOrgPos = "left";
    } else {
        setTimeout(function () {
            document.querySelector(`#large-org-right`).style.display = "block";
            document.querySelector(`#large-org-left`).dataset.orbit = cameraPos['largeOrganisation']['mobile']['left']['orbit'];
            document.querySelector(`#large-org-left`).dataset.target = cameraPos['largeOrganisation']['mobile']['left']['target'];
        }, 10);

        cameraOrbit = cameraPos['largeOrganisation']['mobile']['centre']['orbit'];
        cameraTarget = cameraPos['largeOrganisation']['mobile']['centre']['target'];

        largeOrgPos = "centre";
    }


}

function displayHotSpots() {
    switch (activeMenuItem) {
        case "large-organisation-menu":
            modelViewer.querySelectorAll('.large-hotspot').forEach((hotspot) => {
                hotspot.style.visibility = 'visible';
            });
            break;
        case "public-sector-menu":
            modelViewer.querySelectorAll('.public-hotspot').forEach((hotspot) => {
                hotspot.style.visibility = 'visible';
            });
            break;
    }

    document.querySelector("#large-organisation-energy-supply").style.visibility = 'visible';
}
