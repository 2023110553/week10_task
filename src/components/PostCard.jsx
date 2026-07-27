import styled from 'styled-components';
import { Link } from 'react-router-dom';

const PostCardWrapper = styled(Link)`
    display: flex;
    flex-flow: column nowrap;
    width: 100%;
    height: 100%;
    background: var(--bg-element1);
    border-radius: 4px;
    min-width: 0;
    box-shadow: 0 4px 16px 0 rgba(0, 0, 0, .04);
    transition: box-shadow 0.25s ease-in, transform 0.25s ease-in;
    text-decoration: none;
    color: inherit;

    &:hover {
        transform: translateY(-8px);
        box-shadow: 0 12px 20px 0 rgba(0, 0, 0, 0.08);
    }
`;

const TopSection = styled.div`
    display: block;
    color: inherit;
    text-decoration: none;
    cursor: pointer;
`;

const RatioImgBlock = styled.div`
    padding-top: 52.1921%;
    width: 100%;
    position: relative;
    img{
        position: absolute;
        height: 100%;
        width: 100%;
        inset: 0px;
        color: transparent;
        display: block;
        object-fit: cover;
    }
`; 

const BottomSection = styled.div`
    padding: 1rem;
    display: flex;
    flex: 1 1;
    flex-direction: column;
    min-width: 0;
`;

const Post = styled.div`
    display: block;
    color: inherit;
    text-decoration: none;
    cursor: pointer;
`;

const PostTitle = styled.h4 `
    font-size: 1rem;
    margin: 0 0 .25rem;
    line-height: 1.5;
    word-break: break-word;
    color: var(--text1);
    text-overflow: ellipsis;
    white-space: nowrap;
    overflow-x: hidden;
    overflow-y: hidden;
    @media screen and (max-width: 767px) {
        white-space: normal;
    }
`;

const PostSummary = styled.div `
    flex: 1 1;
`;

const PostClamp= styled.p `
    display: -webkit-box;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
    height: 3.9375rem;
    -webkit-line-clamp: 3;
    color: #495057;
    margin: 0 0 1.5rem;
    word-break: break-word;
    overflow-wrap: break-word;
    font-size: .875rem;
    line-height: 1.5;
`;

const PostSubInfo = styled.div`
    margin-top: auto;
    font-size: .75rem;
    line-height: 1.5;
    color: #868e96;
`;

const PostSeperator = styled.span`
    margin-left: .25rem;
    margin-right: .25rem;
`;

const PostFooter = styled.div`
    padding: .625rem 1rem;
    border-top: 1px solid #f1f3f5;
    display: flex;
    font-size: .75rem;
    line-height: 1.5;
    justify-content: space-between;
`;

const PostUserInfo = styled.div`
    text-decoration: none;
    color: inherit;
    display: flex;
    align-items: center;
    img{
        color: transparent;
        object-fit: cover;
        border-radius: 50%;
        width: 1.5rem;
        height: 1.5rem;
        display: block;
        margin-right: .5rem;
    }
`;

const PostUserInfoText = styled.span`

    color: #868e96;
    b {
        color: #212529;
    }
`;

const PostCardLike = styled.div `
    display: flex;
    align-items: center;
    color: #212529;
    svg{
        width: .75rem;
        height: .75rem;
        margin-right: .5rem;
    }
`;

export default function PostCard({post}){
    
    return(
    
    <PostCardWrapper to={`/posts/${post.id}`}>
        <TopSection>
            <RatioImgBlock>
                <img src={post.thumbnail}/>
            </RatioImgBlock>
        </TopSection>

        <BottomSection>
            <Post>
                <PostTitle>{post.title}</PostTitle>
                <PostSummary>
                    <PostClamp>{post.content}</PostClamp>
                </PostSummary>    
            </Post>

            <PostSubInfo>
                <span>{post.date}<PostSeperator>·</PostSeperator>{post.comments}개의 댓글</span>
            </PostSubInfo>
        </BottomSection>

        <PostFooter>
            <PostUserInfo>
                <img src={post.thumbnail}/>
                <PostUserInfoText>
                    by <b>{post.author.name}</b>
                </PostUserInfoText>
            </PostUserInfo>

            <PostCardLike>
                <svg viewBox="0 0 24 24"><path fill="currentColor" d="m18 1-6 4-6-4-6 5v7l12 10 12-10V6z"></path></svg>
                {post.likes}
            </PostCardLike>
        </PostFooter>

    </PostCardWrapper>

    );
}