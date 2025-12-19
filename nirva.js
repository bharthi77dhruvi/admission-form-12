function getData(){
    fetch("http://jsonplaceholder.typicode.come/users")
    .then(response=> response.json)
    .then (Data => console.log(Data))
    .catch(error => console.log("error",error));
}

getData();
