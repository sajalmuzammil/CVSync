import { useState } from "react";
import { toast } from "react-toastify";
function JobReviews({ jobId }) {
  const [review, setReview] =
    useState("");

  const [rating, setRating] =
    useState("");

  const [editIndex, setEditIndex] =
    useState(null);

  const [reviews, setReviews] =
    useState(
      JSON.parse(
        localStorage.getItem(
          `reviews-${jobId}`
        )
      ) || []
    );

  const handleReview =
    () => {
      if (
        !review ||
        !rating
      ) {
        toast(
          "Please add rating and review"
        );
        return;
      }

      let updatedReviews =
        [...reviews];

      if (
        editIndex !== null
      ) {
        updatedReviews[
          editIndex
        ] = {
          review,
          rating,
        };

        toast(
          "Review Updated"
        );

        setEditIndex(
          null
        );
      } else {
        updatedReviews.push(
          {
            review,
            rating,
          }
        );

        toast(
          "Review Added"
        );
      }

      localStorage.setItem(
        `reviews-${jobId}`,
        JSON.stringify(
          updatedReviews
        )
      );

      setReviews(
        updatedReviews
      );

      setReview("");
      setRating("");
    };

  const handleDelete =
    (index) => {
      const updatedReviews =
        reviews.filter(
          (
            _,
            i
          ) =>
            i !== index
        );

      localStorage.setItem(
        `reviews-${jobId}`,
        JSON.stringify(
          updatedReviews
        )
      );

      setReviews(
        updatedReviews
      );

      toast(
        "Review Deleted"
      );
    };

  const handleEdit =
    (
      item,
      index
    ) => {
      setReview(
        item.review
      );

      setRating(
        item.rating
      );

      setEditIndex(
        index
      );
    };

  return (
    <div
      style={{
        marginTop:
          "30px",
        background:
          "#1e293b",
        padding:
          "20px",
        borderRadius:
          "12px",
        color:
          "white",
      }}
    >
      <h2>
        Reviews &
        Ratings
      </h2>

      <select
        value={rating}
        onChange={(e) =>
          setRating(
            e.target.value
          )
        }
        style={{
          width:
            "100%",
          padding:
            "10px",
          marginBottom:
            "15px",
          borderRadius:
            "8px",
          background:
            "#0f172a",
          color:
            "white",
        }}
      >
        <option value="">
          Select Rating
        </option>

        <option value="1">
          ⭐ 1
        </option>

        <option value="2">
          ⭐⭐ 2
        </option>

        <option value="3">
          ⭐⭐⭐ 3
        </option>

        <option value="4">
          ⭐⭐⭐⭐ 4
        </option>

        <option value="5">
          ⭐⭐⭐⭐⭐ 5
        </option>
      </select>

      <textarea
        placeholder="Write Review..."
        value={review}
        onChange={(e) =>
          setReview(
            e.target.value
          )
        }
        style={{
          width:
            "100%",
          padding:
            "10px",
          borderRadius:
            "8px",
          height:
            "100px",
          marginBottom:
            "15px",
          background:
            "#0f172a",
          color:
            "white",
          border:
            "none",
        }}
      />

      <button
        onClick={
          handleReview
        }
        style={{
          background:
            "#3b82f6",
          border:
            "none",
          padding:
            "10px 20px",
          color:
            "white",
          borderRadius:
            "8px",
          cursor:
            "pointer",
        }}
      >
        {editIndex !==
        null
          ? "Update Review"
          : "Add Review"}
      </button>

      <div
        style={{
          marginTop:
            "20px",
        }}
      >
        {reviews.map(
          (
            item,
            index
          ) => (
            <div
              key={index}
              style={{
                background:
                  "#0f172a",
                padding:
                  "15px",
                borderRadius:
                  "10px",
                marginBottom:
                  "10px",
              }}
            >
              <p>
                ⭐ Rating:{" "}
                {
                  item.rating
                }
              </p>

              <p>
                {
                  item.review
                }
              </p>

              <div
                style={{
                  display:
                    "flex",
                  gap: "10px",
                  marginTop:
                    "10px",
                }}
              >
                <button
                  onClick={() =>
                    handleEdit(
                      item,
                      index
                    )
                  }
                  style={{
                    background:
                      "#f1bb5e",
                    border:
                      "none",
                    padding:
                      "8px 14px",
                    color:
                      "white",
                    borderRadius:
                      "8px",
                    cursor:
                      "pointer",
                  }}
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    handleDelete(
                      index
                    )
                  }
                  style={{
                    background:
                      "red",
                    border:
                      "none",
                    padding:
                      "8px 14px",
                    color:
                      "white",
                    borderRadius:
                      "8px",
                    cursor:
                      "pointer",
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}

export default JobReviews;