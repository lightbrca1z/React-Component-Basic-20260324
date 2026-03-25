import Download from './Download.jsx';

export default function ForItem({ book }) {
  const detail = book.download ? (
    <dd>
      {book.summary}
      <Download isbn={book.isbn} />
    </dd>
  ) : (
    <dd>{book.summary}</dd>
  );

  return (
    <>
      <dt>
        <a href={`https://wings.msn.to/books/${book.isbn}/${book.isbn}.jpg`}>
          {book.title}（{book.price}円）
        </a>
      </dt>
      {detail}
    </>
  );
}
