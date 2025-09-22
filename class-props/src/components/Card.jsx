const Card = ({title, description, text}) =>{
    return(
        <section>
            <h2>{title}</h2>
            <p>{description}</p>
            <p>{text}</p>
        </section>
    )
}

export default Card;