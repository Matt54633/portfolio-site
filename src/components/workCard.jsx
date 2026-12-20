const WorkCard = ({ image, title, description, children, href }) => {
  return (
    <a href={href} className="flex" target="blank">
      <div className="flex flex-row gap-4 w-full rounded-xl bg-medium-grey ring-2 ring-inset ring-transparent transition hover:ring-light-grey">
        <div className="flex w-full flex-col items-stretch justify-between gap-2 lg:flex-row-reverse lg:items-center">
          <img
            src={`/${image}`}
            alt="Work Type Icon"
            className="aspect-[4/3] w-full rounded-t-xl object-cover lg:w-1/5 lg:rounded-bl-none lg:rounded-br-xl lg:rounded-tl-none lg:rounded-tr-xl"
          />
          <div className="flex flex-col justify-between gap-1 px-4 py-3.5 text-[1rem] lg:flex-1">
            <h1 className="text-[1.15rem] font-bold">{title}</h1>

            <p className="mb-2 font-medium">{description}</p>
            {children}
          </div>
        </div>
      </div>
    </a>
  );
};

export default WorkCard;
