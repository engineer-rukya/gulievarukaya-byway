// type Props = {
//     href: string
//     img: string
// }
// export function CartsApp(props: Props){
//     return(
//         <a href={props.href} target="_blank">
type Props = {
  avatarUrl: string;
  name: string;
  title: string;
};

export function CartsApp({ avatarUrl, name, title }: Props) {
  return (
    <div>
      <img src={avatarUrl} alt={`${name}'s avatar`} />
      <p className='name'>{name}</p>
      <p className='title'>{title}</p>
    </div>
  );
}