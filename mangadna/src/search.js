load('config.js');
function execute(key, page) {
    if(!page) page = "1"
    key=encodeURI(key)
    console.log(key)
    let response = fetch(BASE_URL+"/search?q="+key+"&page="+page)
    if(response.ok){
    var books = response.html().select(".home-item")
	var listBook = []
    console.log(books)
	books.forEach(book => {
        text=book.select(".htitle a").text();
    if(book.select(".htitle a").text().toUpperCase().includes("RAW")){
text= "RAW "+text.replace("Raw","") 
    }
    listBook.push({
		name: text,
		link: book.select(".htitle a").attr("href"),
		cover: checkimg(book.select("img")),
		description: book.select(".chapter-item").first().text(),
		host: BASE_URL
	})
    })
    if (listBook.length == 0) next = ""
    else next = (parseInt(page) + 1).toString();

    return Response.success(listBook,next)
}
    return null;
}