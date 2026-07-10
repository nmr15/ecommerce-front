import { useContext } from 'react'
import { CategoryContext } from '../context/CategoryContext'
import { Button, Input, ProductCardHome, ProductSlider } from '../components/importComponents'
import Register from './Register'

const Home = () => 
{
  const { data, loading, error } = useContext(CategoryContext);

  if (loading) return <p>Loading data from backend</p>;
  if (error) return <p>Error {error}</p>;

  return (
    <>
      <h1>Home</h1>
      {/* <Register /> */}
      {data.map((data) =>(
        <li key={data._id}>{data.name}</li>
      ))}
    </>
  )
}

export default Home
