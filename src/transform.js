import dummyData from "./data/dummy_data.js";

export const transfromData = (apiData) => {

    const BASE_URL = import.meta.env.VITE_API_BASE_URL;
    const Dummy = dummyData[apiData.id-1];

    return {
        id: apiData.id,
        title: apiData.name,
        content: apiData.content,
        thumbnail: apiData.image ? `${BASE_URL}${apiData.image}` : Dummy.thumbnail,

        summary: Dummy.summary,
        author: Dummy.author,
        likes: Dummy.likes,
        date: Dummy.date,
        comments: Dummy.comments
    }

}