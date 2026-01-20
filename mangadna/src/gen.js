load('config.js');
function execute(url, page) {
    if(!page) page = "1"
    if(url.includes("manga-genre")){
        url=url+"/"+page
    }else{
url=url.replace("/manga","")
     url = BASE_URL+"/manga/page/"+page+url
    }
    
    var doc = Http.get(url).html()
	var books = doc.select(".home-item")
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
		cover: checkimg(book.select("img"),
		description: book.select(".chapter").first().text(),
		host: BASE_URL
	})
    })
    if (listBook.length == 0) next = ""
    else next = (parseInt(page) + 1).toString();

    return Response.success(listBook,next)
}
//https://hentaifox.com/gallery/88707/