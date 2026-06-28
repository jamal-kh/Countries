import flagData from "../../assets/data.json";
import { useParams } from "react-router-dom";
import Flag from "../../component/flag/flag"; // Ensure the path is correct
import { KeyboardBackspaceOutlined } from "@mui/icons-material";
import { Link } from "react-router-dom";

const CountryPage = () => {
  const { countryFlag } = useParams();

  // Find the country data by alpha3Code
  const countryData = flagData.find((c) => c.alpha3Code === countryFlag);

  if (!countryData) {
    return <div>Country not found</div>; // Handle case where country is not found
  }

  return (
    <section className="page-body">
      <Link to="/" className="Back-btn" aria-label="Go back">
        <KeyboardBackspaceOutlined />
        <p>Back</p>
      </Link>
      <Flag country={countryData} />
    </section>
  );
};

export default CountryPage;
