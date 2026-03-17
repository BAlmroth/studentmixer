import styled from 'styled-components';

// 3 styled-components CSS-in-JS
const Mixed = styled.div`
  padding: 24px;
  border-radius: 12px;
  background-color: ${(props) => props.color || '#7b1f1f'};
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

// 3 styled h1
const MixedHeading = styled.h1`
  font-size: 2rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-align: center;
  color: #f5e6c8;
`;

// 4 extends MixedHeading, overwrites some props
const MixedSubHeading = styled(MixedHeading)`
  font-size: 1rem;
  font-weight: 400;
  color: #c9a87c;
  letter-spacing: 0.12em;
`;

// 5 color prop passed from App.jsx
export function MixedList({ color }) {
    return (
        <Mixed color={color}>
            <MixedHeading>Mixed</MixedHeading>
            <MixedSubHeading>extend</MixedSubHeading>
        </Mixed>
    )
}