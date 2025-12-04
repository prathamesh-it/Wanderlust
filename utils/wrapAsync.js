module.exports = function wrapAsync(fn) {
  return function(req, res, next) {
    fn(req, res, next).catch(next);
  }
}
// Purpose → to catch async errors (like rejected promises, DB failures) and forward them to Express’s error handler.

// It doesn’t create errors, only catches and forwards.