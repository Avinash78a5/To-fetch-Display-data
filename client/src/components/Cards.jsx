const Cards = ({name,role})=>{
    return(
        <>
          <div className="flex mb-5">
            <div className="mx-auto flex max-w-sm items-center gap-x-4 rounded-xl bg-white p-6 shadow-lg outline outline-black/5 dark:bg-slate-800 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10">
                <div>
                    <div className="text-xl font-medium text-black dark:text-white">Quotes</div>
                    <p className="text-gray-500 dark:text-gray-400">Really wish we have some time to work hard</p>
                    <p className="text-gray-500 dark:text-gray-400">{name}</p>
                    <p className="text-gray-500 dark:text-gray-400">{role}</p>
                </div>
            </div>
          </div>
        </>
    )
}

export default Cards;