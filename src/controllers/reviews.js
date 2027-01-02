import { createReview } from "../models/reviews.js";

const submitReview = async (req, res, next) => {
  const userId = req.session.user.id;
  const carId = req.params.id;
  const rating = Number(req.body.rating);
  const comment = req.body.comment?.trim() || "";

  if (
    !Number.isInteger(rating) ||
    rating < 1 ||
    rating > 5 ||
    !comment ||
    comment.length > 300
  ) {
    return res.redirect(`/vehicle/${carId}?error=true`);
  }

  try {
    await createReview(userId, carId, rating, comment);
    res.redirect(`/vehicle/${carId}`);
  } catch (error) {
    next(error);
  }
};

export { submitReview };
