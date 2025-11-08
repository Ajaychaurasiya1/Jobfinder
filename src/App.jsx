import Navbar from "./Components/Navbar/index";
import Header from "./Components/Header/index";
import Searchbar from "./Components/Searchbar/index";
import JobCard from "./Components/Jobcard/index";
import JobDummyData from "./JobDummyData";

function App() {
  return (
    <>
      <div>
        <Navbar />
        <Header />
        <Searchbar />
        {JobDummyData.map((job) => (
          <JobCard key={job.id} {...job} />
        ))}
      </div>
    </>
  );
}

export default App;
