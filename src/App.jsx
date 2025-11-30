import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Profile from "./profile";

function App() {
  const [userName, setUserName] = useState("");
  const [profileData, setProfileData] = useState(null);
  const handleUserName = (e) => {
    setUserName(e.target.value);
  };
  const profileDataHandler = (e) => {
    e.preventDefault();
    console.log(userName);
    const getData = async () => {
      const query = `
              query userPublicProfile($username: String!) {
      matchedUser(username: $username) {
        contestBadge {
          name
          expired
          hoverText
          icon
        }
        username
        githubUrl
        twitterUrl
        linkedinUrl
        profile {
          ranking
          userAvatar
          realName
          aboutMe
          school
          websites
          countryName
          company
          jobTitle
          skillTags
          postViewCount
          postViewCountDiff
          reputation
          reputationDiff
          solutionCount
          solutionCountDiff
          categoryDiscussCount
          categoryDiscussCountDiff
        }
      }
      }   
      `;
      const res = await fetch("https://leetcode.com/graphql/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query, variables: { username: userName } }),
      });
      const resDate = await res.json();
      console.log(resDate.data);
      setProfileData(resDate.data);
    };
    getData();
  };
  return (
    <div style={{ padding: 20 }}>
      {!profileData ? (
        <form onSubmit={profileDataHandler}>
          <label htmlFor="userName">
            Enter username:
            <input type="text" value={userName} onChange={handleUserName} />
          </label>
          <button type="submit">Submit</button>
        </form>
      ) : (
        <Profile data={profileData.matchedUser}></Profile>
      )}
    </div>
  );
}

export default App;
