load('config.js');
function execute(url) {
    let data=[]
    let doc=fetch(url)
    //console.log(doc.html().select(".text-center img"))
   if(doc.ok){
       doc=doc.html()
       let img=doc.select(".read-content img")
       img.forEach(e=>{
           data.push({link:checkimg(e)})
       })
   }
        return Response.success(data);
 }