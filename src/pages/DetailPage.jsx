import styled, { createGlobalStyle } from 'styled-components';
import { useParams } from 'react-router-dom';
import NavBar from '../components/NavBar';
import DetailHeader from '../components/DetailHeader';
import PostContent from '../components/PostContent';
import AuthorCard from '../components/AuthorCard';
import FloatingBar from '../components/FloatingBar';
import dummyData from '../data/dummy_data.js';

import { useState, useEffect } from 'react';
import { transfromData } from '../transform.js';
import client from "../api";
const GlobalStyle = createGlobalStyle`
  body {
    background-color: #ffffff !important;
  }
`;

const DetailLayout = styled.div`
  padding-bottom: 4rem;

`;

export default function DetailPage() {
  const { id } = useParams(null); 
  
  const [post, setPost] = useState();
      const fetchData = async() =>{
          try{
              const res = await client.get(`/${id}`);
              console.log(res);
              
              const formattedDatas= transfromData(res.data);
              setPost(formattedDatas);
          }
          catch(error){
              console.log(error);
          }
      };
  
      useEffect(()=>{
          fetchData();
      },[]);
      if (!post) {
        return null;
      }
  return (
    <>
    <GlobalStyle />
    <DetailLayout>
      <NavBar isDetail={true} authorName={post.author.name} />
      <FloatingBar post={post}/>
      <DetailHeader post={post} />
      <PostContent post={post} />
      <AuthorCard post={post} />

    </DetailLayout>
    </>
  );
}