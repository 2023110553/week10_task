import styled from 'styled-components';

const FloatingBarWrapper = styled.div`
    position: fixed;
    top: 18rem;
    left: calc(50% - 500px);
    @media (max-width: 1024px) {
        display: none;
    }
`;

const FloatingBarBox = styled.div`
width: 4rem;
    background: #f8f9fa;
    border: 1px solid #f1f3f5;
    border-radius: 2rem;
    padding: 0.5rem;
    display: flex;
    flex-direction: column;
    -webkit-box-align: center;
    align-items: center;
    box-sizing: border-box;
`;

const Btn = styled.div`
height: 3rem;
    width: 3rem;
    display: flex;
    -webkit-box-align: center;
    align-items: center;
    -webkit-box-pack: center;
    justify-content: center;
    background: #ffffff;
    border: 1px solid #dee2e6;
    border-radius: 1.5rem;
    cursor: pointer;
    z-index: 5;
    svg{
        color: #868e96;
        width: 24px;
    height: 24px;
    }
    &:hover {
    svg{
        color: #212529;
    }
    border-color: #212529;
}
`;

const Likes = styled.div`
margin-top: 0.5rem;
    color: #495057;
    line-height: 1;
    font-size: 0.75rem;
    margin-bottom: 1rem;
    font-weight: bold;
`;

export default function FloatingBar({post}) {
  return (
    <FloatingBarWrapper> 
        <FloatingBarBox>
            <Btn>
                <svg width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M18 1l-6 4-6-4-6 5v7l12 10 12-10v-7z"></path></svg>
            </Btn>

            <Likes>{post.likes}</Likes>

            <Btn>
                <svg width="24" height="24" viewBox="0 0 24 24" class="share"><path fill="currentColor" d="M5 7c2.761 0 5 2.239 5 5s-2.239 5-5 5-5-2.239-5-5 2.239-5 5-5zm11.122 12.065c-.073.301-.122.611-.122.935 0 2.209 1.791 4 4 4s4-1.791 4-4-1.791-4-4-4c-1.165 0-2.204.506-2.935 1.301l-5.488-2.927c-.23.636-.549 1.229-.943 1.764l5.488 2.927zm7.878-15.065c0-2.209-1.791-4-4-4s-4 1.791-4 4c0 .324.049.634.122.935l-5.488 2.927c.395.535.713 1.127.943 1.764l5.488-2.927c.731.795 1.77 1.301 2.935 1.301 2.209 0 4-1.791 4-4z"></path></svg>
            </Btn>
        </FloatingBarBox>
    </FloatingBarWrapper> 
  );
}


