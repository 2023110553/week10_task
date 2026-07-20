import styled from 'styled-components';
import FollowButton from './FollowButton';

const AuthorLayout = styled.div`
  margin-top: 16rem;
  margin-bottom: 6rem;
  width: 768px;
  margin-left: auto;
  margin-right: auto;
  
  @media (max-width: 1024px) {
    margin-top: 8rem;
    margin-bottom: 3rem;
  }
`;

const AuthorContainer = styled.div`
  @media (max-width: 1024px) {
    padding-left: 1rem;
    padding-right: 1rem;
  }
`;

const Author = styled.div`
  display: flex;
  -webkit-box-pack: justify;
  justify-content: space-between;
  -webkit-box-align: center;
  align-items: center;
`;

const AuthorLeft = styled.div`
  display: flex;
`;

const AuthorImgWrapper = styled.div`
  color: inherit;
  cursor: pointer;

  img {
    display: block;
    width: 8rem;
    height: 8rem;
    border-radius: 50%;
    object-fit: cover;
    box-shadow: rgba(0, 0, 0, 0.06) 0px 0px 4px 0px;
  }
`;

const AuthorInfoWrapper = styled.div`
  display: flex;
  flex-direction: column;
  -webkit-box-pack: center;
  justify-content: center;
  margin-left: 1rem;
  margin-right: 1rem;
`;

const AuthorName = styled.div`
  font-size: 1.5rem;
  line-height: 1.5;
  font-weight: bold;
  color: #212529;
  cursor: pointer;
  
  &:hover {
    text-decoration: underline; 
  }
`;

const AuthorRight = styled.div`
  width: 96px;
  height: 32px;
  font-size: 16px;
  
  @media (max-width: 1024px) {
    width: 80px;
    height: 24px;
    font-size: 14px;
  }
`;

export default function AuthorCard({ post }) {
  return (
    <AuthorLayout>
      <AuthorContainer>
        <Author>
          
          <AuthorLeft>
            <AuthorImgWrapper>
              <img src={post.thumbnail} alt="author" />
            </AuthorImgWrapper>

            <AuthorInfoWrapper>
              <AuthorContainer>
                <AuthorName>{post.author.name}</AuthorName>
              </AuthorContainer>
            </AuthorInfoWrapper>
          </AuthorLeft>

          <AuthorRight>
            <FollowButton />
          </AuthorRight>

        </Author>
      </AuthorContainer>
    </AuthorLayout>
  );
}