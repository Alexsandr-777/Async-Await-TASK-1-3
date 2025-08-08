
// // ============ Lesson 17 task # 1 (async / await) ===============
// const POSTS_URL = "https://jsonplaceholder.typicode.com/posts";
// let isLoading = false;
// const createNewPost = async () => {
//     try {
//         isLoading = true;
//     const getUrl= await fetch(POSTS_URL, {
//         method: "POST"
//     });
//     if (!getUrl.ok) {
//         throw new Error (`ошибка получения данных`)
//     };
//     const response  = await getUrl.json();
//     console.log("response", response);
//     } catch(error) {
//         console.log("error", error);
//     }  finally{
//         isLoading = false;
//     };
// };
// const result = createNewPost();
// console.log (result);

// // ============ Lesson 17 task # 2 (async / await) ===============

// const TODOS_URL = 'https://jsonplaceholder.typicode.com/todos';
// const getTodosByIds = async (ids) => {
//     try {
//     const requests =  ids.map((id) =>  fetch(`${TODOS_URL}/${id}`));
//     const response = await Promise.all(requests);
//     const allTasks = await response.map((data) => data.json());
//     console.log(allTasks);
//     }  catch(error) {
//       console.log(error);
//     };
// };
// getTodosByIds([43, 21, 55, 100, 10]);

// ============ Lesson 17 task # 3 (async / await) ===============
const ALBUMS_URL = `https://jsonplaceholder.typicode.com/albums`;
const container = document.querySelector(`#data-container`);

const togleLoader = () => {
    const loaderHtml = document.querySelector (`#loader`);
    loaderHtml.hidden = !loaderHtml.hidden
};

const createTextAlbum  = ((text) => {
    const nameAlbum = document.createElement(`li`);
    nameAlbum.innerText = text;
    return nameAlbum;
});

const renderAlbums = async () => {
    try{
        togleLoader();
        const requests = await fetch(ALBUMS_URL);
        const response = await requests.json();
        response.forEach(element => {
            const itemAlbum = createTextAlbum (element.title);
            container.append (itemAlbum);
        }); 
    } catch(err) {
        console.log (`error`, err)
    } finally{
        togleLoader();
    };   
};
renderAlbums();