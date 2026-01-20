function execute(url) {
    let id=""
    if(!url.match(/==(\d+)$/)){
        var doc = Http.get(url + "/").html()
    let text= doc.select("script:not([src]):not([type]):not([id]):not([data-*])").html() 
    id= text.match(/\\"series_id\\"\s*:\s*(\d+)/)[1]
    
    }else{
     id = url.match(/==(\d+)$/)[1];
    }
    console.log(id)
let response = fetch("https://api.omegascans.org/chapter/query?page=1&perPage=30&series_id="+id);
    if (response.ok) {
        let doc = response.json();
        let last_page=doc.meta.last_page
        console.log(last_page)
        var data = [];
        
        
        for(var i=1;i<=last_page;i++){
            data.unshift("https://api.omegascans.org/chapter/query?page="+i+"&perPage=30&series_id="+id)
        }
        return Response.success(data);
    }
  return null;
}