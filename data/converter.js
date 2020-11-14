const fs = require('fs');


// A converter to convert data from a semi manual 
// crawler from the crags website to more convenient format for us to work with


console.log("Converting Climbing routes data");

const inputFiles = fs.readdirSync('./', { withFileTypes: 'json' })
inputFiles.forEach(file => {
    const fileName = file.name;
    if (fileName.endsWith('.json')) {
        console.log(`Converting ${fileName}`)
        const site = JSON.parse(fs.readFileSync(`./${fileName}`));
        const formattedSite = formatSite(site);
        fs.writeFileSync(`./converted/${fileName}`, JSON.stringify(formattedSite, null, 2));
        console.log(`Finished Converting ${fileName}`)
    }
})

console.log("Finished converting all routes data successfully");

function formatSite(site) {
    if (site.subCrags) {
        site.subCrags.forEach(crag => {
            if (crag.sectors) {
                crag.sectors.forEach(sector => {
                    sector.routes = formatRoutes(sector.routes)
                })
            }
            if (crag.routes) {
                crag.routes = formatRoutes(crag.routes)
            }
        })
    }
    if (site.sectors) {
        site.sectors.forEach(sector => {
            sector.routes = formatRoutes(sector.routes)
        })
    }
    if (site.routes) {
        site.routes = formatRoutes(site.routes)
    }
    return site
}


function formatRoutes(routes) {
    return routes.map(formatRoute)
}
function formatRoute(r) {
    let tmp = r['FIELD5'].split(',')
    const bolts = tmp.length === 2 ? tmp[1] : undefined;

    tmp = r['FIELD5'].split(' ')

    const height = tmp.length === 2 ? tmp[1].replace('m', '') : undefined;
    const type = tmp[0];

    tmp = r['Grade'].split('Set by')
    const setBy = tmp.length === 2 ? tmp[1].trim() : undefined

    const stars = r['Grade'].match(/★/g)
    return {
        name: r['Grade'].split('Set by')[0].replace(/★/g, '').trim(),
        grade: r['Style'].split(' ')[1] || r['Style'].split(':')[1],
        type,
        setBy,
        height,
        bolts,
        stars: stars ? stars.length : undefined
    }
}