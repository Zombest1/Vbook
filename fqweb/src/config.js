let config_host = "https://fanqienovel.com"
let config_host2 = "https://tt.sjmyzq.cn/api/raw_full?item_id="

if (typeof host !== "undefined") {
    config_host2 = host
}

    
let replaceCover = (u) => {
    if (u.startsWith("https://")) u = u.substring(8)
    else u = u.substring(7)
    let uArr = u.split("/")
    uArr[0] = "https://i0.wp.com/p6-novel.byteimg.com/origin"
    let uArr2 = []
    uArr.forEach((x) => {
        if (!x.includes("?") && !x.includes("~")) uArr2.push(x)
        else uArr2.push(x.split("~")[0])
    })
    u = uArr2.join("/")
    return u
}

// function getchap(chapid){
// url = "https://tt.sjmyzq.cn/api/raw_full?item_id="+ chapid
// console.log(url+"o-k")
//     let response_chapter_info = fetch(url)
//     if (response_chapter_info.ok) {
//         let json = response_chapter_info.json();
//         if(json.data.data!=null&&json.data.data!="undefined"){
//             let chapter_info = json.data.data.content.replace(/<br\s*\/?>|\n/g, "<br><br>");
//                 console.log(json.data.data)
//         return chapter_info
//         }
//          console.log(json.data.content)
//         let chapter_info = json.data.content.replace(/<br\s*\/?>|\n/g, "<br><br>");
//         return chapter_info
//     }
//     return null;
// }