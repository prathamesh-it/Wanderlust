class ExpressError extends Error
{
    constructor(statusCode , message)
    {
        super();
        this.statusCode = statusCode;
        this.message = message;
    }

}

module.exports =  ExpressError;


// Purpose → to throw meaningful errors with status codes.

// It doesn’t “catch” anything. It’s just a tool to create structured errors.