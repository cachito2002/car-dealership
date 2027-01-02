import {
  createReview,
  deleteReview,
  getReviewById,
  updateReview,
} from "../models/reviews.js";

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

const removeReview = async (req, res, next) => {
  const reviewId = req.params.id;
  const user_id = req.session.user.id;
  try {
    const deleted = await deleteReview(reviewId, user_id);
    if (!deleted) {
      const err = new Error("You can't delete this review");
      err.status = 403;
      return next(err);
    }
    res.redirect(`/vehicle/${deleted.car_id}`);
  } catch (error) {
    next(error);
  }
};

const editReviewPage = async (req, res, next) => {
  const reviewId = req.params.id;
  const user_id = req.session.user.id;

  try {
    const review = await getReviewById(reviewId);
    if (!review || review.user_id !== user_id) {
      const err = new Error("You can't edit this review");
      err.status = 403;
      return next(err);
    }
    res.render("edit-review", {
      title: "Edit Review",
      review,
      error: req.query.error === "true",
    });
  } catch (error) {
    next(error);
  }
};

const saveReview = async (req, res, next) => {
  const reviewId = req.params.id;
  const user_id = req.session.user.id;
  const rating = Number(req.body.rating);
  const comment = req.body.comment?.trim() || "";
  try {
    if (
      !Number.isInteger(rating) ||
      rating < 1 ||
      rating > 5 ||
      !comment ||
      comment.length > 300
    ) {
      return res.redirect(`/reviews/${reviewId}/edit?error=true`);
    }
    const updated = await updateReview(reviewId, user_id, rating, comment);

    if (!updated) {
      const err = new Error("You can't edit this review");
      err.status = 403;
      return next(err);
    }
    res.redirect(`/vehicle/${updated.car_id}`);
  } catch (error) {
    next(error);
  }
};

export { submitReview, removeReview, saveReview, editReviewPage };
