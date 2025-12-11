type Props = {
    href: string
    img: string
}
export function CartsApp(props: Props){
    return(
        <a href={props.href} target="_blank">
            <img src={props.img} alt="logo" />
        </a>
    )
}


