import styled from 'styled-components';
import FollowButton from './FollowButton';

const HeaderLayout = styled.div`
  margin-top: 5.5rem;
  width: 768px;
  margin-left: auto;
  margin-right: auto;
  
  @media (max-width: 1024px) {
    margin-top: 2rem;
  }

  @media (max-width: 768px) {
    width: 100%;
  }
`;

const HeaderWrapper = styled.div`
  @media (max-width: 1024px) {      
    padding-left: 1rem;
    padding-right: 1rem;
  }
`;

const Title = styled.h1`
  font-size: 3rem;
  line-height: 1.5;
  letter-spacing: -0.004em;
  margin-top: 0px;
  font-weight: 800;
  color: #212529;
  margin-bottom: 2rem;
  word-break: keep-all;
  overflow-wrap: break-word;
  transition: color 0.125s ease-in;

  @media (max-width: 1024px) {
    font-size: 2.25rem;
  }
`;

const InfoWrapper = styled.div`
  font-size: 1rem;
  color: var(--text2);
  display: flex;
  -webkit-box-pack: justify;
  justify-content: space-between;
  -webkit-box-align: center;
  align-items: center;
  
  @media (max-width: 768px) {
    margin-bottom: 0.75rem;
  }
`;

const Info = styled.div`
  @media (max-width: 768px) {
    font-size: 0.875rem;
  }
`;

const InfoText = styled.span`
  color: #212529;
  font-weight: bold;
  
  b {
    color: #868e96;
    font-weight: normal;
  }
`;

const InforTextSeperator = styled.span`
  margin-left: 0.5rem;
  margin-right: 0.5rem;
`;

const BtnWrapper = styled.div`
  display: flex;
`;

const LikeBtn = styled.button`
  display: none;
  background: #ffffff;
  border: 1px solid #adb5bd;
  padding-left: 0.75rem;
  padding-right: 0.75rem;
  -webkit-box-align: center;
  align-items: center;
  height: 1.5rem;
  border-radius: 0.75rem;
  outline: none;
  font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", "Apple SD Gothic Neo", "Malgun Gothic", "맑은 고딕", 나눔고딕, "Nanum Gothic", "Noto Sans KR", "Noto Sans CJK KR", arial, 돋움, Dotum, Tahoma, Geneva, sans-serif;
  
  svg {
    width: 0.75rem;
    height: 0.75rem;
    margin-right: 0.75rem;
    color: #868e96;
  }

  span {
    font-size: 0.75rem;
    font-weight: bold;
    color: #868e96;
  }

  @media (max-width: 1024px) {
    display: flex;
    margin-left: 0.25rem;
  }
`;

export default function DetailHeader({ post }) {
  return (
    <HeaderLayout>
      <HeaderWrapper>
        <Title>{post.title}</Title>

        <InfoWrapper>
          <Info>
            <InfoText>
              {post.author.name}
              <InforTextSeperator>·</InforTextSeperator>
              <b>{post.date}</b>
            </InfoText>
          </Info>

          <BtnWrapper>
            <FollowButton /> 
            
            <LikeBtn>
              <svg width="24" height="24" viewBox="0 0 24 24">
                <path fill="currentColor" d="M18 1l-6 4-6-4-6 5v7l12 10 12-10v-7z"></path>
              </svg>
              <span>{post.likes}</span>
            </LikeBtn>
          </BtnWrapper>
        </InfoWrapper>
      </HeaderWrapper>
    </HeaderLayout>
  );
}