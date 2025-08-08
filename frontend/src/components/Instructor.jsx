// import React, { useState } from "react";
// import "../styles/HijabStyles.css";
// import Hijab from "../assets/Hijab.webp";
// import hijab2 from "../assets/hijab2.jpg";

// const HijabStyles = () => {
//   const [styles, setStyles] = useState([
//     {
//       id: 1,
//       name: "Elegant Wrap",
//       description: "A classy wrap for formal occasions.",
//       image: Hijab,
//       reviews: [],
//     },
//     {
//       id: 2,
//       name: "Casual Chic",
//       description: "A comfortable style for daily wear.",
//       image: hijab2,
//       reviews: [],
//     },
//   ]);

//   const [reviewText, setReviewText] = useState("");
//   const [rating, setRating] = useState(0);
//   const [showTable, setShowTable] = useState({});

//   const handleSubmitReview = (styleId) => {
//     if (!reviewText || rating === 0) {
//       return alert("Please add text and rating");
//     }
//     setStyles((prev) =>
//       prev.map((style) =>
//         style.id === styleId
//           ? {
//               ...style,
//               reviews: [...style.reviews, { text: reviewText, rating }],
//             }
//           : style
//       )
//     );
//     setReviewText("");
//     setRating(0);
//   };

//   const handleEditReview = (styleId, reviewIndex, newText, newRating) => {
//     setStyles((prev) =>
//       prev.map((style) =>
//         style.id === styleId
//           ? {
//               ...style,
//               reviews: style.reviews.map((review, index) =>
//                 index === reviewIndex
//                   ? { text: newText, rating: newRating }
//                   : review
//               ),
//             }
//           : style
//       )
//     );
//   };

//   const handleDeleteReview = (styleId, reviewIndex) => {
//     setStyles((prev) =>
//       prev.map((style) =>
//         style.id === styleId
//           ? {
//               ...style,
//               reviews: style.reviews.filter((review, index) => index !== reviewIndex),
//             }
//           : style
//       )
//     );
//   };

//   const averageRating = (reviews) => {
//     if (reviews.length === 0) return 0;
//     return (
//       reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
//     ).toFixed(1);
//   };

//   return (
//     <div className="hijab-page">
//       <h1>Hijab Styles</h1>
//       <div className="styles-grid">
//         {styles.map((style) => (
//           <div key={style.id} className="style-card">
//             <img src={style.image} alt={style.name} />
//             <h2>{style.name}</h2>
//             <p>{style.description}</p>
//             <p> {averageRating(style.reviews)} / 5</p>
//             <button onClick={() => setShowTable((prev) => ({ ...prev, [style.id]: !prev[style.id] }))}>
//               {showTable[style.id] ? "Hide Reviews" : "Show Reviews"}
//             </button>
//             {showTable[style.id] && (
//               <div>
//                 <h3>Reviews:</h3>
//                 {style.reviews.map((rev, index) => (
//                   <div key={index} className="review">
//                     <p>{"⭐".repeat(rev.rating)}</p>
//                     <p>{rev.text}</p>
//                     <button onClick={() => {
//                       const newText = prompt("Enter new review text", rev.text);
//                       const newRating = Number(prompt("Enter new rating (1-5)", rev.rating));
//                       handleEditReview(style.id, index, newText, newRating);
//                     }}>
//                       Edit
//                     </button>
//                     <button onClick={() => handleDeleteReview(style.id, index)}>Delete</button>
//                   </div>
//                 ))}
//                 <h3>Add Review:</h3>
//                 <textarea
//                   placeholder="Write your review..."
//                   value={reviewText}
//                   onChange={(e) => setReviewText(e.target.value)}
//                 ></textarea>
//                 <select
//                   value={rating}
//                   onChange={(e) => setRating(Number(e.target.value))}
//                 >
//                   <option value="0">Select Rating</option>
//                   {[1, 2, 3, 4, 5].map((num) => (
//                     <option key={num} value={num}>
//                       {num} Star{num > 1 && "s"}
//                     </option>
//                   ))}
//                 </select>
//                 <button onClick={() => handleSubmitReview(style.id)}>Submit Review</button>
//               </div>
//             )}
//           </div>
//         ))}
//       </div>
//       </div>
//   )
// }
// export default HijabStyles;

import React, { useRef, useState } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast';



export default function AddUser() {
    const [value, setValue] = useState({
        name: '',
        fathername: '',
        email: '',
        phone: ""
    })
    const handleOnchange = (e) => {
        setValue({
            ...value,
            [e.target.name]: e.target.value
        })
    };


    const CloseRef = useRef()
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const adduser = await axios.post('http://localhost:8000/api/create', value)
            const response = adduser.data
            if (response.success) {
                toast.success(response.Message)
                CloseRef.current.click()

            }
            console.log(response)
        } catch (error) {
            console.log(error)
        }


    };
    return (
        <>


            <div id="addEmployeeModal" className="modal fade">
                <div className="modal-dialog">
                    <div className="modal-content">
                        <form onSubmit={handleSubmit}>
                            <div className="modal-header">
                                <h4 className="modal-title">Add Employee</h4>
                                <button type="button" className="close" data-bs-dismiss="modal" aria-hidden="true" ref={CloseRef}>&times;</button>
                            </div>
                            <div className="modal-body">
                                <div className="form-group">
                                    <label>Name</label>
                                    <input type="text" value={value.name} name='name' onChange={handleOnchange} className="form-control" required />
                                </div>
                                <div className="form-group">
                                    <label>Father </label>
                                    <input type="text" value={value.fathername} name='fathername' onChange={handleOnchange} className="form-control" required />
                                </div>
                                <div className="form-group">
                                    <label>Email</label>
                                    <input type="email" value={value.email} name='email' onChange={handleOnchange} className="form-control" required />

                                </div>
                                <div className="form-group">
                                    <label>Phone</label>
                                    <input type="text" value={value.phone} name='phone' onChange={handleOnchange} className="form-control" required />
                                </div>
                            </div>
                            <div className="modal-footer">
                                <input type="button" className="btn btn-default" data-bs-dismiss="modal" value="Cancel" />
                                <input type="submit" className="btn btn-primary" value="Add" />
                            </div>

                        </form>
                    </div>
                </div>
            </div>



        </>
    )
}