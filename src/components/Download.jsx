import dl_icon from '../image/dl.png';

export default function Download({ isbn }) {
  return (
    <>
      <a href={`https://wings.msn.to/index.php/-/A-07/${isbn}/`} target="_blank" rel="noreferrer">
        <img src={dl_icon} alt="Sample Download" style={{ width: 20, height: 20, marginLeft: 8 }} />
      </a>
    </>
  );
}
