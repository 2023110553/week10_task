import styled from 'styled-components';
import NavBar from '../components/NavBar';
import HomeTab from '../components/HomeTab';
import PostCard from '../components/PostCard';
import dummyData from "../data/dummy_data.js";

import axios from 'axios';
import { useEffect, useState } from 'react';
import { transfromData } from '../transform.js';
import client from "../api";

const HomeLayout = styled.div`
    display: flex;
    margin: 0 auto;
    flex-flow: row wrap;
    `;

const PostLayout = styled.div`
    width: 100%;
    margin-top: 32px;
    margin-bottom: 16px;
    @media screen and (max-width: 1056px) {
        padding-left: 16px;
        padding-right: 16px;
    }
    @media screen and (max-width: 768px) {
        margin-top: 16px;
    }
    `;

const PostGrid = styled.div`
    background-color: transparent;
    display: grid;
    padding: 0;
    margin: 0;
    grid-gap: 32px;;
    grid-template-columns: repeat(4, 1fr);



    @media (max-width: 1440px) {
    grid-template-columns: repeat(3, 1fr);
    }

    @media (max-width: 1056px) {
    grid-template-columns: repeat(2, 1fr);
    }

    @media (max-width: 768px) {
    grid-template-columns: repeat(1, 1fr);
    gap: 16px;
    }
    `;

function MainPage() {

    const [posts, setPosts] = useState([]);
    const fetchData = async() =>{
        try{
            const res = await client.get('/');
            console.log(res);
            
            const formattedDatas= res.data.map((item)=>transfromData(item));
            setPosts(formattedDatas);
        }
        catch(error){
            console.log(error);
        }
    };

    useEffect(()=>{
        fetchData();
    },[]);


    return (
        <HomeLayout>
            <NavBar isDetail={false} />
            <HomeTab />
            <PostLayout>
                <PostGrid>
                    {posts.map((post) => (
                        <PostCard
                            key={post.id}
                            post={post}
                        />
                    ))}
                </PostGrid>
            </PostLayout>
        </HomeLayout>
    )
}

export default MainPage
