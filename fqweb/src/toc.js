load('config.js');


function execute(url) {
   var pathname = url.replace(/^https?:\/\/[^\/]+/, '').split('?')[0].split('#')[0];
    console.log(pathname)
    const regex = /(?:book_id=|\/)(\d+)(?:\?|$)/;
    let book_id = pathname.match(regex)[1]
    const book = [];
    let newurl = `https://fanqienovel.com/api/reader/directory/detail?bookId=${book_id}`
    console.log(newurl)
    
	let response = fetch(newurl);
    if (response.ok) {
        let doc = response.json();
        
        let el = doc.data.chapterListWithVolume
let namelist=doc.data.volumeNameList
console.log(namelist.length)
for(i=0;i<namelist.length;i++){
 el[i].forEach(e=>{ book.push({
                name: e.title,           
                url:"https://fanqienovel.com/reader/"+e.itemId
            })})
}
    
           
        
        return Response.success(book);
    }
    return null;
}
