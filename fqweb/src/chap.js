load('config.js');

function execute(url) {
    
    const regex = /(?:item_id=|\/)(\d+)$/;
    let chapid = url.match(regex)[1];
    url = config_host2+ chapid// + "/content?item_id=" 
    console.log(url)
    if (typeof getchap === "function") {
var text=getchap(chapid)
console.log(text);
if(text!=null){
return Response.success(getchap(chapid));
}
return null;
//
} else {
    console.log("Hàm adx chưa được khai báo");

    let response_chapter_info = fetch(url)
    if (response_chapter_info.ok) {
        let json = response_chapter_info.json();
        if(json.data.data!=null){
let chapter_info = json.data.data.content.replace(/<br\s*\/?>|\n/g, "<br><br>");
console.log(json.data.data)
        return Response.success(chapter_info);
        }
        let chapter_info = json.data.content.replace(/<br\s*\/?>|\n/g, "<br><br>");
        return Response.success(chapter_info);
    }
}
    return Response.error("Kiểm tra lại app Fanqie");
}

