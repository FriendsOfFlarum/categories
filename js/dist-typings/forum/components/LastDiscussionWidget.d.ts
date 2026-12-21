import Component from 'flarum/common/Component';
import type Discussion from 'flarum/common/models/Discussion';
import ItemList from 'flarum/common/utils/ItemList';
import type Mithril from 'mithril';
interface Attrs {
    discussion: Discussion;
}
export default class LastDiscussionWidget extends Component<Attrs> {
    /**
     * Whether or not the user hover card is visible.
     */
    cardVisible: boolean;
    oninit(vnode: Mithril.Vnode<Attrs, this>): void;
    view(): JSX.Element;
    content(): ItemList<unknown>;
    oncreate(vnode: Mithril.VnodeDOM<Attrs, this>): void;
    onremove(vnode: Mithril.VnodeDOM<Attrs, this>): void;
    /**
     * Show the user card.
     */
    showCard(): void;
    /**
     * Hide the user card.
     */
    hideCard(): void;
}
export {};
