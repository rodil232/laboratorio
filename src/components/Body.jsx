import {db} from '../db'
import Card from './Card'



const  Body = () => {
  return (
    <main className="container-xl mt-5">
      <h2 className="text-center">Nuestra Colección</h2>

      <div className="row mt-5">
        {db.map((guitarra) => (
          <Card
            key={guitarra.id}
            guitarra={guitarra}
          />
        ))}
      </div>
    </main>
  )
}

export default Body