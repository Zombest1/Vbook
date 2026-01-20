let BASE_URL="https://mangadna.com";

try {
    if (CONFIG_URL) {
        BASE_URL = CONFIG_URL;
    }
    
} catch (error) {
}
function checkimg(e){
    let url = e.attr("data-src").trim();
            if (!url) {
                url = e.attr("data-lazy-src").trim();
            }
            if (!url) {
                url = e.attr("src").trim();
            }
            return url;
}