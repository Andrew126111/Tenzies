import '../App.css'
export default function tenBtn(props){
    const styles = props.isHeld ? { backgroundColor: '#59E391' } : null
    const className = `tenBtn ${props.isWin ? 'won' : ''}`
    
    return(
        <button className={className} style={styles} onClick={props.onClick}>{props.value}</button>
    )
}