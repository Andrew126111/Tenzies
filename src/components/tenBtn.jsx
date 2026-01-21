import '../App.css'
export default function tenBtn(props){
    const styles = props.isHeld ? { backgroundColor: '#59E391' } : null
    
    return(
        <button className="tenBtn" style={styles} onClick={props.onClick}>{props.value}</button>
    )
}