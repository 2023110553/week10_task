import styled from 'styled-components';

const FollowBtnWrapper = styled.div`
  width: 96px;
  height: 32px;
  font-size: 16px;

  @media (max-width: 1024px) {     
    width: 80px;
    height: 24px;
    font-size: 14px;
  }
`;

const FollowBtn = styled.button`
  display: flex;
  box-shadow: none;
  -webkit-box-align: center;
  align-items: center;
  -webkit-box-pack: center;
  justify-content: center;
  background-color: var(--bg-element1);
  cursor: pointer;
  border-radius: 16px;
  font-weight: 700;
  width: 100%;
  height: 100%;
  white-space: nowrap;
  outline: none;
  font-size: 16px;
  color: #12b886;
  border: 1px solid #12b886;
  font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", "Apple SD Gothic Neo", "Malgun Gothic", "맑은 고딕", 나눔고딕, "Nanum Gothic", "Noto Sans KR", "Noto Sans CJK KR", arial, 돋움, Dotum, Tahoma, Geneva, sans-serif;
  
  @media (max-width: 768px) {
    font-size: 14px;
  }
`;

export default function FollowButton() {
  return (
    <FollowBtnWrapper> 
      <FollowBtn>팔로우</FollowBtn>
    </FollowBtnWrapper> 
  );
}