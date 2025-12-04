import Footer from "./component/Footer";
import Nav from "./component/Navbar";
import Questions from "./component/QnA";
import Reasons from "./component/ReasonsToJoin";
import Subscription from "./component/Subscriptions";
import Trends from "./component/Trends";


const App = () => {
  return (
    <div className="bg-black px-30 text-white">
      <Nav />
      <Trends/>
      <Reasons />
      <Questions />
      <Subscription/>
      <Footer />
    </div>
  );
};

export default App;
