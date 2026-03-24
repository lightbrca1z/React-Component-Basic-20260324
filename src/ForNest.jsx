import { Fragment } from  'react';
import ForItem from './ForItem.jsx';

export default function ForList({ src }) {
  return (
    <dl>    
        {
            src.map(elem => (
                <ForItem book={elem} key={elem.isbn} />
            ))
        }
    </dl>
  );
}