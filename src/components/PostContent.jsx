import styled from 'styled-components';

const PostLayout = styled.div`
  width: 768px;
  margin: 5rem auto 0px;
  
  @media (max-width: 1024px) {
    padding-left: 1rem;
    padding-right: 1rem;
  }
`;

const PostWrapper = styled.div`
  font-size: 1.125rem;
  color: #212529;
  transition: color 0.125s ease-in;
  line-height: 1.7;
  letter-spacing: -0.004em;
  word-break: keep-all;
  overflow-wrap: break-word;
`;

const Summary = styled.h1`
  line-height: 1.5;
  margin-bottom: 1rem;
  font-size: 2.5rem;
`;

export default function PostContent({ post }) {
  return (
    <PostLayout>
      <PostWrapper>
        <Summary>{post.summary}</Summary>
        <p>{post.content}</p>
      </PostWrapper>
    </PostLayout>
  );
}