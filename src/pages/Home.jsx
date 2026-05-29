import Hero from '../components/Hero';
import ReservationForm from '../components/ReservationForm';

const Home = () => {
  return (
    <>
      <Hero />
      <div className="home-below">
        <ReservationForm />
      </div>
    </>
  );
};

export default Home;
