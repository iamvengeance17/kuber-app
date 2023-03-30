export const validation = ()=> ({

    Email: {
        format: {
            pattern: /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w\w+)+$/,
            message: 'Incorrect email*'
        }
    },
})