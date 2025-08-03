

function AccordionItem({ children, title }: AccordionItemPros): JSX.Element {
    const [ expanded, setExpanded ] = useState(false);
  
    function toggleItem() {
      setExpanded(!expanded);
    }
  
    const body = <View style={styles.accordBody}>{ children }</View>;
  
    return (
      <View style={styles.accordContainer}>
        <TouchableOpacity style={styles.accordHeader} onPress={ toggleItem }>
          <Text style={styles.accordTitle}>{ title }</Text>
          <Icon name={ expanded ? 'chevron-up' : 'chevron-down' }
                size={20} color="#bbb" />
        </TouchableOpacity>
        { expanded && body }
      </View>
    );
  }