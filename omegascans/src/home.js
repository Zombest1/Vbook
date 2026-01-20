load('config.js');
function execute() {
    return Response.success([
        { title: "Commic", input: BASE_URL + "/truyen-tranh", script: "gen.js" },
        
    ]);
}