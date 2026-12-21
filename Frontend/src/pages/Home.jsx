import Categories from "../components/Categories.jsx"
import CategoryCard from "../components/CategoryCard.jsx"
import PaperCard from "../components/PaperCard.jsx"
import SearchBar from "../components/SearchBar.jsx"

const Home = () => {
  return (
    <div className="flex-1">
      <Categories title="Recent Papers" altText="Papers" altLink="/papers">
        {/* <CategoryCard title="BA" subtitle="Bachelor of Arts" program="ba" />
  <CategoryCard title="BCA" subtitle="Bachelor of Computer Applications" program="bca" />
  <CategoryCard title="BCom" subtitle="Bachelor of Commerce" program="bcom" />
  <CategoryCard title="BSc" subtitle="Bachelor of Science" program="bsc" />
  <CategoryCard title="BTech" subtitle="Bachelor of Technology" program="btech" /> */}
        <PaperCard title="Computer Networks" program="BCA" course="other" semester="5" year="2026" linkTo="/papers/paper123" />
        <PaperCard title="Logical Organization of computer" program="BCA" course="other" semester="1" year="2024" linkTo="/papers/paper123" />
        <PaperCard title="Indian Polity - I" program="BCA" course="MDC" semester="1" year="2024" linkTo="/papers/paper123" />
        <PaperCard title="Basics of Data Science using Python" program="BCA" course="other" semester="6" year="2026" linkTo="/papers/paper123" />
      </Categories>
      {/* <Categories title="My Saved Papers" /> */}
      <Categories title="Program Categories">
        {/* <CategoryCard title="BA" subtitle="Bachelor of Arts" program="ba" />
  <CategoryCard title="BCA" subtitle="Bachelor of Computer Applications" program="bca" />
  <CategoryCard title="BCom" subtitle="Bachelor of Commerce" program="bcom" />
  <CategoryCard title="BSc" subtitle="Bachelor of Science" program="bsc" />
  <CategoryCard title="BTech" subtitle="Bachelor of Technology" program="btech" /> */}
        <CategoryCard abbr="BA" name="Bachelor of Arts" count="0" />
        <CategoryCard abbr="BCA" name="Bachelor of Computer Application" count="0" />
        <CategoryCard abbr="B.Com" name="Bachelor of Commerce" count="0" />
        <CategoryCard abbr="B.Com" name="Bachelor of Commerce" count="0" />
        <CategoryCard abbr="B.Sc" name="Bachelor of Science" count="0" />
      </Categories>
      <Categories title="Course Categories">
        {/* <CategoryCard title="AEC" subtitle="Ability Enhancement Course" course="aec" />
  <CategoryCard title="SEC" subtitle="Skill Enhancement Course" course="sec" />
  <CategoryCard title="VAC" subtitle="Value Added Course" course="vac" />
  <CategoryCard title="VOC" subtitle="Vocational Course" course="voc" />
  <CategoryCard title="MDC" subtitle="Multidisciplinary Course" course="mdc" /> */}
        <CategoryCard abbr="AEC" name="Ability Enhancement Course" count="0" />
        <CategoryCard abbr="SEC" name="Skill Enhancement Course" count="0" />
        <CategoryCard abbr="VAC" name="Value Added Course" count="0" />
        <CategoryCard abbr="VOC" name="Vocational Course" count="0" />
        <CategoryCard abbr="MDC" name="Multidisciplinary Course" count="0" />
      </Categories>
      {/* <Categories title="Recent Papers" /> */}
    </div>
  )
}

export default Home