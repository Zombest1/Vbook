load('config.js');
function execute() {
    let home=[]
    url=BASE_URL+"/manga";
    console.log(url)
    let response=fetch(url)
    
    if(response.ok){
      doc=  response.html()
        doc=doc.select(".c-tabs-content li a")
        console.log(doc)
        doc.forEach(e=>{
            home.push({title:e.text(),input:e.attr('href'),script: "gen.js"},)
        })
    }
    return Response.success(home);
}