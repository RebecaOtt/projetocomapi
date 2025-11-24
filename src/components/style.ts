import styled from "styled-components";

export const Page = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px; 
`;

export const Header = styled.header`
background: #2c4894ff;
  color: #ffde00; 
  text-align: center;
  padding: 30px 20px;
`;

export const ListContainer = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 20px;
  list-style: none;
  padding: 0;
  margin: 30px;
`;

export const Card = styled.li`
  background: #630b0bcb;
  border-radius: 12px;
  padding: 15px;
  text-align: center;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s;

  &:hover {
    transform: scale(1.05);
  }

  h1{
  color: white;
  }
`;

export const Image = styled.img`
  width: 120px;
  height: 120px;
`;