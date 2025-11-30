import React from "react";

export default function Profile({ data }) {
  return (
    <div>
      <div className="flex flex-col items-center justify-cente p-4">
        <img
          src={data.profile.userAvatar}
          className="h-10 w-10 rounded-full object-cover"
        />
        <div>{data.username}</div>
      </div>

      <div className="flex-reverse">
        <div className="flex gap-1 flex-wrap">
          <div>skills:</div>
          <div className="flex justify-around gap-1">
            {data.profile.skillTags.map((el, ind, arr) => {
              return (
                <div key={ind}>
                  {el}
                  {ind != arr.length - 1 ? "," : "."}
                </div>
              );
            })}
          </div>
        </div>
        <div>Post View Counts:{data.profile.postViewCount}</div>
        <div>Reputation:{data.profile.reputation}</div>
        <div></div>
      </div>
    </div>
  );
}
